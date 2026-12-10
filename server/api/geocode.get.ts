import { createError, getQuery, type H3Event } from "h3";
import type { GeocodeResult } from "#shared/types/station";

interface ApiAdresseFeature {
  geometry?: {
    type?: string;
    coordinates?: number[];
  } | null;
  properties?: {
    label?: string | null;
    city?: string | null;
    postcode?: string | null;
  } | null;
}

interface ApiAdresseResponse {
  features?: ApiAdresseFeature[];
}

const DEFAULT_LIMIT = 5;
const MAX_LIMIT = 5;
const MIN_QUERY_LENGTH = 2;
const MAX_QUERY_LENGTH = 120;

function buildGeocodeCacheKey(event: H3Event): string {
  try {
    const query = getQuery(event);
    const rawQ = Array.isArray(query.q) ? query.q[0] : query.q;
    const normalizedQ =
      typeof rawQ === "string" ? rawQ.trim().toLowerCase() : "";

    const rawLimit = Array.isArray(query.limit) ? query.limit[0] : query.limit;
    const parsedLimit =
      rawLimit !== undefined && rawLimit !== ""
        ? Number(rawLimit)
        : DEFAULT_LIMIT;
    const limitKey =
      Number.isFinite(parsedLimit) && parsedLimit >= 1
        ? String(Math.min(MAX_LIMIT, Math.floor(parsedLimit)))
        : `invalid:${String(rawLimit)}`;

    return `geocode:${normalizedQ}:${limitKey}`;
  } catch {
    return "geocode:invalid";
  }
}

export default defineCachedEventHandler(
  async (event): Promise<GeocodeResult[]> => {
    const query = getQuery(event);

    if (Array.isArray(query.q)) {
      throw createError({
        statusCode: 400,
        statusMessage: "Paramètre q dupliqué",
      });
    }

    if (query.q !== undefined && query.q !== null && typeof query.q !== "string") {
      throw createError({
        statusCode: 400,
        statusMessage: "Paramètre q invalide",
      });
    }

    const q = (query.q ?? "").trim();
    if (q.length < MIN_QUERY_LENGTH) {
      return [];
    }
    if (q.length > MAX_QUERY_LENGTH) {
      throw createError({
        statusCode: 400,
        statusMessage: `La recherche ne doit pas dépasser ${MAX_QUERY_LENGTH} caractères`,
      });
    }

    let limit = DEFAULT_LIMIT;
    if (query.limit !== undefined && query.limit !== null && query.limit !== "") {
      if (Array.isArray(query.limit)) {
        throw createError({
          statusCode: 400,
          statusMessage: "Paramètre limit dupliqué",
        });
      }
      const parsedLimit = Number(query.limit);
      if (!Number.isFinite(parsedLimit) || parsedLimit < 1) {
        throw createError({
          statusCode: 400,
          statusMessage: "Paramètre limit invalide",
        });
      }
      limit = Math.min(MAX_LIMIT, Math.floor(parsedLimit));
    }

    try {
      const response = await $fetch<ApiAdresseResponse>(
        "https://api-adresse.data.gouv.fr/search/",
        {
          method: "GET",
          headers: {
            "User-Agent": "JuicyMapNuxt/1.0",
          },
          timeout: 5000,
          query: {
            q,
            limit,
          },
        },
      );

      const results: GeocodeResult[] = [];
      for (const feature of response?.features ?? []) {
        const coords = feature.geometry?.coordinates;
        if (!Array.isArray(coords) || coords.length < 2) {
          continue;
        }
        const lng = coords[0];
        const lat = coords[1];
        if (
          typeof lat !== "number" ||
          !Number.isFinite(lat) ||
          typeof lng !== "number" ||
          !Number.isFinite(lng)
        ) {
          continue;
        }

        const label = feature.properties?.label?.trim();
        if (!label) {
          continue;
        }

        results.push({
          label,
          city: feature.properties?.city?.trim() || "",
          postcode: feature.properties?.postcode?.trim() || "",
          lat,
          lng,
        });
      }

      return results;
    } catch (err: unknown) {
      const cause =
        err && typeof err === "object" && "cause" in err
          ? (err as { cause?: unknown }).cause
          : undefined;
      console.error("[API /api/geocode]", cause ?? err);
      throw createError({
        statusCode: 502,
        statusMessage: "Service de géocodage indisponible",
      });
    }
  },
  {
    maxAge: 3600,
    swr: true,
    getKey: buildGeocodeCacheKey,
  },
);

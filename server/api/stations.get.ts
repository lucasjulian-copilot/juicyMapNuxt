import { createError, getQuery } from "h3";
import type { ChargingStation } from "#shared/types/station";
import {
  buildStationsCacheKey,
  mapAndFilterStations,
  mapConnectorsToOcmTypeIds,
  parseStationsQuery,
  type OpenChargeMapPoi,
} from "../utils/stationFilters";

export type { OpenChargeMapPoi };

export default defineCachedEventHandler(
  async (event): Promise<ChargingStation[]> => {
    const filters = parseStationsQuery(getQuery(event));

    const config = useRuntimeConfig(event);
    if (!config.openChargeMapApiKey) {
      throw createError({
        statusCode: 500,
        statusMessage: "Configuration serveur incomplète",
      });
    }

    const ocmQuery: Record<string, string | number | boolean> = {
      output: "json",
      latitude: filters.lat,
      longitude: filters.lng,
      distance: filters.distance,
      distanceunit: "KM",
      maxresults: 100,
      compact: true,
      verbose: false,
    };

    if (filters.connectors.length > 0) {
      ocmQuery.connectiontypeid = mapConnectorsToOcmTypeIds(
        filters.connectors,
      ).join(",");
    }

    if (filters.minPowerKw !== null && filters.minPowerKw > 0) {
      ocmQuery.minpowerkw = filters.minPowerKw;
    }

    try {
      const response = await $fetch<OpenChargeMapPoi[]>(
        "https://api.openchargemap.io/v3/poi/",
        {
          method: "GET",
          headers: {
            "X-API-Key": config.openChargeMapApiKey,
            "User-Agent": "JuicyMapNuxt/1.0",
          },
          timeout: 8000,
          query: ocmQuery,
        },
      );

      if (!Array.isArray(response)) {
        return [];
      }

      return mapAndFilterStations(response, filters);
    } catch (err: unknown) {
      const cause =
        err && typeof err === "object" && "cause" in err
          ? (err as { cause?: unknown }).cause
          : undefined;
      console.error("[API /api/stations]", cause ?? err);
      throw createError({
        statusCode: 502,
        statusMessage: "Erreur lors de l'appel à OpenChargeMap",
      });
    }
  },
  {
    maxAge: 300,
    swr: true,
    getKey: buildStationsCacheKey,
  },
);

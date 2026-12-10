import { createError, getQuery, type H3Event } from "h3";
import type {
  ChargingStation,
  ConnectorType,
  StationConnectionDto,
} from "#shared/types/station";

export interface OpenChargeMapConnection {
  ConnectionTypeID?: number | null;
  ConnectionType?: {
    ID?: number;
    Title?: string | null;
  } | null;
  PowerKW?: number | null;
  Quantity?: number | null;
}

export interface OpenChargeMapPoi {
  ID: number;
  StatusTypeID?: number | null;
  StatusType?: {
    ID?: number;
    Title?: string | null;
    IsOperational?: boolean | null;
  } | null;
  AddressInfo?: {
    Title?: string | null;
    AddressLine1?: string | null;
    Town?: string | null;
    Latitude?: number | null;
    Longitude?: number | null;
  } | null;
  NumberOfPoints?: number | null;
  Connections?: OpenChargeMapConnection[] | null;
}

export interface ParsedStationsQuery {
  lat: number;
  lng: number;
  distance: number;
  minPowerKw: number | null;
  connectors: ConnectorType[];
  operationalOnly: boolean;
}

export const DEFAULT_LAT = 48.8566;
export const DEFAULT_LNG = 2.3522;
export const DEFAULT_DISTANCE_KM = 10;

export const CONNECTOR_OCM_TYPE_IDS: Record<ConnectorType, readonly number[]> = {
  type2: [25, 1036],
  ccs: [33, 32],
  chademo: [2],
  domestic: [28, 23, 13, 3],
};

const VALID_CONNECTORS = new Set<ConnectorType>([
  "type2",
  "ccs",
  "chademo",
  "domestic",
]);

const OCM_CONNECTION_TITLES: Record<number, string> = {
  2: "CHAdeMO",
  3: "Domestique (BS1363)",
  13: "Domestique (Europlug)",
  23: "Domestique (CEE 7/5)",
  25: "Type 2 (Socket)",
  28: "Domestique (Type E)",
  32: "Combo CCS (Type 1)",
  33: "Combo CCS (Type 2)",
  1036: "Type 2 (Attaché)",
};

const OCM_STATUS_TITLES: Record<number, string> = {
  50: "Opérationnelle",
  75: "Partiellement opérationnelle",
  100: "Non opérationnelle",
  150: "En maintenance",
  200: "Retirée du service",
};

function readScalarParam(
  rawValue: unknown,
  paramName: string,
): string | undefined {
  if (rawValue === undefined || rawValue === null) {
    return undefined;
  }
  if (Array.isArray(rawValue)) {
    throw createError({
      statusCode: 400,
      statusMessage: `Paramètre ${paramName} dupliqué`,
    });
  }
  if (
    typeof rawValue !== "string" &&
    typeof rawValue !== "number" &&
    typeof rawValue !== "boolean"
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: `Paramètre ${paramName} invalide`,
    });
  }
  const trimmed = String(rawValue).trim();
  return trimmed === "" ? undefined : trimmed;
}

function parseFiniteNumber(
  raw: string,
  paramName: string,
): number {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) {
    throw createError({
      statusCode: 400,
      statusMessage: `Paramètre ${paramName} invalide (nombre attendu)`,
    });
  }
  return parsed;
}

export function parseStationsQuery(
  rawQuery: Record<string, unknown>,
): ParsedStationsQuery {
  const rawLat = readScalarParam(rawQuery.lat, "lat");
  const lat =
    rawLat === undefined ? DEFAULT_LAT : parseFiniteNumber(rawLat, "lat");
  if (lat < -90 || lat > 90) {
    throw createError({
      statusCode: 400,
      statusMessage: "Paramètre lat hors limites [-90, 90]",
    });
  }

  const rawLng = readScalarParam(rawQuery.lng, "lng");
  const lng =
    rawLng === undefined ? DEFAULT_LNG : parseFiniteNumber(rawLng, "lng");
  if (lng < -180 || lng > 180) {
    throw createError({
      statusCode: 400,
      statusMessage: "Paramètre lng hors limites [-180, 180]",
    });
  }

  const rawDistance = readScalarParam(rawQuery.distance, "distance");
  let distance = DEFAULT_DISTANCE_KM;
  if (rawDistance !== undefined) {
    const parsedDistance = parseFiniteNumber(rawDistance, "distance");
    if (parsedDistance <= 0) {
      throw createError({
        statusCode: 400,
        statusMessage: "Paramètre distance invalide (nombre > 0 attendu)",
      });
    }
    distance = Math.min(100, Math.max(1, parsedDistance));
  }

  const rawMinPower = readScalarParam(rawQuery.minPowerKw, "minPowerKw");
  let minPowerKw: number | null = null;
  if (rawMinPower !== undefined) {
    const parsedPower = parseFiniteNumber(rawMinPower, "minPowerKw");
    if (parsedPower < 0 || parsedPower > 1000) {
      throw createError({
        statusCode: 400,
        statusMessage: "Paramètre minPowerKw hors limites [0, 1000]",
      });
    }
    minPowerKw = parsedPower === 0 ? null : parsedPower;
  }

  const rawConnectors = rawQuery.connectors;
  let connectorChunks: string[] = [];
  if (typeof rawConnectors === "string") {
    connectorChunks = [rawConnectors];
  } else if (Array.isArray(rawConnectors)) {
    connectorChunks = rawConnectors.map((item) => {
      if (typeof item !== "string") {
        throw createError({
          statusCode: 400,
          statusMessage: "Paramètre connectors invalide",
        });
      }
      return item;
    });
  } else if (rawConnectors !== undefined && rawConnectors !== null) {
    throw createError({
      statusCode: 400,
      statusMessage: "Paramètre connectors invalide",
    });
  }

  const connectorSet = new Set<ConnectorType>();
  for (const chunk of connectorChunks) {
    for (const token of chunk.split(",")) {
      const normalized = token.trim();
      if (!normalized) continue;
      if (!VALID_CONNECTORS.has(normalized as ConnectorType)) {
        throw createError({
          statusCode: 400,
          statusMessage: `Connecteur inconnu : ${normalized}`,
        });
      }
      connectorSet.add(normalized as ConnectorType);
    }
  }
  const connectors = Array.from(connectorSet).sort();

  const rawOperational = readScalarParam(
    rawQuery.operationalOnly,
    "operationalOnly",
  );
  let operationalOnly = true;
  if (rawOperational !== undefined) {
    if (rawOperational === "true" || rawOperational === "1") {
      operationalOnly = true;
    } else if (rawOperational === "false" || rawOperational === "0") {
      operationalOnly = false;
    } else {
      throw createError({
        statusCode: 400,
        statusMessage:
          "Paramètre operationalOnly invalide (true, false, 1 ou 0 attendu)",
      });
    }
  }

  return {
    lat,
    lng,
    distance,
    minPowerKw,
    connectors,
    operationalOnly,
  };
}

export function buildStationsCacheKey(event: H3Event): string {
  try {
    const q = getQuery(event);

    const readCacheScalar = (
      v: unknown,
    ):
      | { kind: "missing" }
      | { kind: "value"; value: string }
      | { kind: "invalid"; key: string } => {
      if (v === undefined || v === null) return { kind: "missing" };
      if (Array.isArray(v)) {
        return { kind: "invalid", key: `dup:${v.map(String).join("|")}` };
      }
      if (
        typeof v === "string" ||
        typeof v === "number" ||
        typeof v === "boolean"
      ) {
        const trimmed = String(v).trim();
        return trimmed === ""
          ? { kind: "missing" }
          : { kind: "value", value: trimmed };
      }
      return { kind: "invalid", key: "invalid:type" };
    };

    const latRes = readCacheScalar(q.lat);
    let latKey: string;
    if (latRes.kind === "invalid") {
      latKey = latRes.key;
    } else if (latRes.kind === "missing") {
      latKey = DEFAULT_LAT.toFixed(3);
    } else {
      const latNum = Number(latRes.value);
      latKey =
        Number.isFinite(latNum) && latNum >= -90 && latNum <= 90
          ? latNum.toFixed(3)
          : `invalid:${latRes.value}`;
    }

    const lngRes = readCacheScalar(q.lng);
    let lngKey: string;
    if (lngRes.kind === "invalid") {
      lngKey = lngRes.key;
    } else if (lngRes.kind === "missing") {
      lngKey = DEFAULT_LNG.toFixed(3);
    } else {
      const lngNum = Number(lngRes.value);
      lngKey =
        Number.isFinite(lngNum) && lngNum >= -180 && lngNum <= 180
          ? lngNum.toFixed(3)
          : `invalid:${lngRes.value}`;
    }

    const distRes = readCacheScalar(q.distance);
    let distKey: string;
    if (distRes.kind === "invalid") {
      distKey = distRes.key;
    } else if (distRes.kind === "missing") {
      distKey = String(DEFAULT_DISTANCE_KM);
    } else {
      const distNum = Number(distRes.value);
      distKey =
        Number.isFinite(distNum) && distNum > 0
          ? String(Math.min(100, Math.max(1, distNum)))
          : `invalid:${distRes.value}`;
    }

    const powerRes = readCacheScalar(q.minPowerKw);
    let powerKey: string;
    if (powerRes.kind === "invalid") {
      powerKey = powerRes.key;
    } else if (powerRes.kind === "missing") {
      powerKey = "all";
    } else {
      const powerNum = Number(powerRes.value);
      powerKey =
        Number.isFinite(powerNum) && powerNum >= 0 && powerNum <= 1000
          ? powerNum === 0
            ? "all"
            : String(powerNum)
          : `invalid:${powerRes.value}`;
    }

    let connKey: string;
    if (q.connectors === undefined || q.connectors === null) {
      connKey = "all";
    } else if (Array.isArray(q.connectors) || typeof q.connectors === "string") {
      const rawConnList = Array.isArray(q.connectors)
        ? q.connectors.map(String)
        : [q.connectors];
      const connTokens = rawConnList
        .flatMap((c) => c.split(","))
        .map((c) => c.trim())
        .filter((c) => c.length > 0);
      connKey =
        connTokens.length > 0
          ? Array.from(new Set(connTokens)).sort().join(",")
          : "all";
    } else {
      connKey = "invalid:type";
    }

    const opRes = readCacheScalar(q.operationalOnly);
    let opKey: string;
    if (opRes.kind === "invalid") {
      opKey = opRes.key;
    } else if (opRes.kind === "missing") {
      opKey = "1";
    } else {
      opKey =
        opRes.value === "true" || opRes.value === "1"
          ? "1"
          : opRes.value === "false" || opRes.value === "0"
            ? "0"
            : `invalid:${opRes.value}`;
    }

    return `stations:${latKey}:${lngKey}:${distKey}:${powerKey}:${connKey}:${opKey}`;
  } catch {
    return "stations:invalid";
  }
}

export function mapConnectorsToOcmTypeIds(
  connectors: readonly ConnectorType[],
): number[] {
  const ids = new Set<number>();
  for (const connector of connectors) {
    for (const id of CONNECTOR_OCM_TYPE_IDS[connector]) {
      ids.add(id);
    }
  }
  return Array.from(ids);
}

export function mapAndFilterStations(
  pois: readonly OpenChargeMapPoi[],
  filters: Pick<
    ParsedStationsQuery,
    "minPowerKw" | "connectors" | "operationalOnly"
  >,
): ChargingStation[] {
  const requiredOcmTypeIds =
    filters.connectors.length > 0
      ? new Set(mapConnectorsToOcmTypeIds(filters.connectors))
      : null;

  const stations: ChargingStation[] = [];

  for (const poi of pois) {
    const lat = poi.AddressInfo?.Latitude;
    const lng = poi.AddressInfo?.Longitude;
    if (
      typeof lat !== "number" ||
      !Number.isFinite(lat) ||
      typeof lng !== "number" ||
      !Number.isFinite(lng)
    ) {
      continue;
    }

    const connections: StationConnectionDto[] = [];
    for (const conn of poi.Connections ?? []) {
      const typeId =
        typeof conn.ConnectionTypeID === "number" &&
        Number.isFinite(conn.ConnectionTypeID)
          ? conn.ConnectionTypeID
          : null;
      const powerKw =
        typeof conn.PowerKW === "number" &&
        Number.isFinite(conn.PowerKW) &&
        conn.PowerKW > 0
          ? conn.PowerKW
          : null;
      const quantity =
        typeof conn.Quantity === "number" &&
        Number.isFinite(conn.Quantity) &&
        conn.Quantity > 0
          ? Math.floor(conn.Quantity)
          : 1;
      const title =
        conn.ConnectionType?.Title?.trim() ||
        (typeId !== null ? OCM_CONNECTION_TITLES[typeId] : undefined) ||
        "Connecteur";

      connections.push({
        typeId,
        title,
        powerKw,
        quantity,
      });
    }

    let maxPowerKw: number | null = null;
    for (const conn of connections) {
      if (
        conn.powerKw !== null &&
        (maxPowerKw === null || conn.powerKw > maxPowerKw)
      ) {
        maxPowerKw = conn.powerKw;
      }
    }

    const rawPoints = poi.NumberOfPoints;
    const summedConnections = connections.reduce(
      (sum, conn) => sum + conn.quantity,
      0,
    );
    const pointsCount =
      typeof rawPoints === "number" &&
      Number.isFinite(rawPoints) &&
      rawPoints > 0
        ? Math.floor(rawPoints)
        : summedConnections;

    const statusTypeId = poi.StatusTypeID ?? null;
    const isOperational = statusTypeId === 50 || statusTypeId === 75;
    const statusTitle =
      (statusTypeId !== null ? OCM_STATUS_TITLES[statusTypeId] : undefined) ??
      "Statut inconnu";

    if (filters.operationalOnly && !isOperational) {
      continue;
    }

    if (
      filters.minPowerKw !== null &&
      filters.minPowerKw > 0 &&
      (maxPowerKw === null || maxPowerKw < filters.minPowerKw)
    ) {
      continue;
    }

    if (requiredOcmTypeIds !== null) {
      const hasMatchingConnector = connections.some(
        (conn) => conn.typeId !== null && requiredOcmTypeIds.has(conn.typeId),
      );
      if (!hasMatchingConnector) {
        continue;
      }
    }

    stations.push({
      id: poi.ID,
      title: poi.AddressInfo?.Title?.trim() || "Station de recharge",
      address: poi.AddressInfo?.AddressLine1?.trim() || "",
      town: poi.AddressInfo?.Town?.trim() || "",
      lat,
      lng,
      pointsCount,
      maxPowerKw,
      isOperational,
      statusTitle,
      connections,
    });
  }

  return stations;
}

export interface OpenChargeMapPoi {
  ID: number;
  AddressInfo?: {
    Title?: string;
    AddressLine1?: string;
    Town?: string;
    Latitude: number;
    Longitude: number;
  };
  NumberOfPoints?: number | null;
  Connections?: Array<{
    PowerKW?: number | null;
  }>;
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const query = getQuery(event);

  try {
    const response = await $fetch<OpenChargeMapPoi[]>(
      "https://api.openchargemap.io/v3/poi/",
      {
        method: "GET",
        headers: {
          "X-API-Key": config.openChargeMapApiKey,
        },
        query: {
          output: "json",
          latitude: query.lat ?? 48.8566,
          longitude: query.lng ?? 2.3522,
          distance: query.distance ?? 10,
          distanceunit: "KM",
          maxresults: 50,
          compact: true,
          verbose: false,
        },
      },
    );

    return response;
  } catch (err: any) {
    console.error("OpenChargeMap cause:", err?.cause ?? err);
    throw createError({
      statusCode: 502,
      statusMessage: "Erreur lors de l'appel à OpenChargeMap",
    });
  }
});

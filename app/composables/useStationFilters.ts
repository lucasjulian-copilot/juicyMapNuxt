import type {
  ChargingStation,
  GeocodeResult,
  StationFilters,
} from "#shared/types/station";

export type GeocodeSuggestionInput = Pick<GeocodeResult, "label" | "lat" | "lng"> &
  Partial<Pick<GeocodeResult, "city" | "postcode">>;

const DEFAULT_FILTERS: StationFilters = {
  searchQuery: "",
  lat: 48.8566,
  lng: 2.3522,
  distanceKm: 10,
  minPowerKw: null,
  connectors: [],
  operationalOnly: true,
};

function isAbortError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  if ("name" in error && (error as { name?: unknown }).name === "AbortError") {
    return true;
  }
  if (
    "cause" in error &&
    error.cause &&
    typeof error.cause === "object" &&
    "name" in error.cause &&
    (error.cause as { name?: unknown }).name === "AbortError"
  ) {
    return true;
  }
  return false;
}

export async function useStationFilters() {
  const filters = useState<StationFilters>("juicymap-filters", () => ({
    ...DEFAULT_FILTERS,
    connectors: [...DEFAULT_FILTERS.connectors],
  }));

  const isFiltersOpen = useState<boolean>("juicymap-filters-open", () => true);
  const recenterKey = useState<number>("juicymap-recenter-key", () => 0);

  const debouncedDistanceKm = ref<number>(filters.value.distanceKm);
  let distanceTimer: ReturnType<typeof setTimeout> | null = null;

  const suggestions = ref<GeocodeResult[]>([]);
  const isSearching = ref(false);
  const isLocating = ref(false);
  const locationError = ref<string | null>(null);

  let skipNextSearch = false;
  let geocodeTimer: ReturnType<typeof setTimeout> | null = null;
  let geocodeController: AbortController | null = null;
  let geocodeSeq = 0;

  function clearDistanceTimer() {
    if (distanceTimer !== null) {
      clearTimeout(distanceTimer);
      distanceTimer = null;
    }
  }

  function clearGeocodePending() {
    if (geocodeTimer !== null) {
      clearTimeout(geocodeTimer);
      geocodeTimer = null;
    }
    if (geocodeController !== null) {
      geocodeController.abort();
      geocodeController = null;
    }
  }

  watch(
    () => filters.value.distanceKm,
    (nextDistance) => {
      if (!import.meta.client) {
        debouncedDistanceKm.value = nextDistance;
        return;
      }
      clearDistanceTimer();
      distanceTimer = setTimeout(() => {
        debouncedDistanceKm.value = nextDistance;
        distanceTimer = null;
      }, 250);
    },
  );

  async function fetchGeocode(queryText: string): Promise<GeocodeResult[]> {
    if (!import.meta.client) return [];

    clearGeocodePending();
    const seq = ++geocodeSeq;
    const controller = new AbortController();
    geocodeController = controller;
    isSearching.value = true;

    try {
      const results = await $fetch<GeocodeResult[]>("/api/geocode", {
        query: { q: queryText },
        signal: controller.signal,
      });

      if (seq !== geocodeSeq) return [];
      const normalized = Array.isArray(results) ? results : [];
      suggestions.value = normalized;
      return normalized;
    } catch (err: unknown) {
      if (seq === geocodeSeq && !isAbortError(err)) {
        suggestions.value = [];
      }
      return [];
    } finally {
      if (seq === geocodeSeq) {
        isSearching.value = false;
        if (geocodeController === controller) {
          geocodeController = null;
        }
      }
    }
  }

  watch(
    () => filters.value.searchQuery,
    (nextQuery) => {
      if (skipNextSearch) {
        skipNextSearch = false;
        return;
      }

      clearGeocodePending();
      const trimmed = nextQuery.trim();

      if (trimmed.length < 2) {
        geocodeSeq += 1;
        suggestions.value = [];
        isSearching.value = false;
        return;
      }

      suggestions.value = [];

      if (!import.meta.client) return;

      geocodeTimer = setTimeout(() => {
        geocodeTimer = null;
        void fetchGeocode(trimmed);
      }, 350);
    },
  );

  onScopeDispose(() => {
    clearDistanceTimer();
    clearGeocodePending();
  });

  function selectSuggestion(item: GeocodeSuggestionInput) {
    clearGeocodePending();
    geocodeSeq += 1;
    isSearching.value = false;
    suggestions.value = [];
    locationError.value = null;

    if (filters.value.searchQuery !== item.label) {
      skipNextSearch = true;
    }

    filters.value = {
      ...filters.value,
      searchQuery: item.label,
      lat: item.lat,
      lng: item.lng,
    };
    recenterKey.value += 1;
  }

  async function submitSearch(rawQuery?: string) {
    const queryText = (rawQuery ?? filters.value.searchQuery).trim();

    if (suggestions.value.length > 0) {
      const firstSuggestion = suggestions.value[0];
      if (firstSuggestion) {
        selectSuggestion(firstSuggestion);
      }
      return;
    }

    if (queryText.length < 2 || !import.meta.client) return;

    clearGeocodePending();
    const results = await fetchGeocode(queryText);
    const firstResult = results[0];
    if (firstResult) {
      selectSuggestion(firstResult);
    }
  }

  function locateMe() {
    if (!import.meta.client) return;

    clearGeocodePending();
    geocodeSeq += 1;
    suggestions.value = [];
    isSearching.value = false;
    locationError.value = null;

    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      locationError.value =
        "La géolocalisation n'est pas prise en charge par votre navigateur.";
      return;
    }

    isLocating.value = true;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        isLocating.value = false;
        const { latitude, longitude } = position.coords;
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
          locationError.value =
            "Position géographique invalide retournée par le navigateur.";
          return;
        }
        filters.value = {
          ...filters.value,
          lat: latitude,
          lng: longitude,
        };
        recenterKey.value += 1;
      },
      (error) => {
        isLocating.value = false;
        if (error.code === error.PERMISSION_DENIED) {
          locationError.value =
            "Impossible d'accéder à votre position. Vérifiez les autorisations du navigateur.";
        } else if (error.code === error.TIMEOUT) {
          locationError.value =
            "La géolocalisation a expiré. Réessayez ou saisissez une adresse.";
        } else {
          locationError.value =
            "Position actuellement indisponible. Saisissez une ville ou une adresse.";
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 60000,
      },
    );
  }

  const queryLat = computed(() => filters.value.lat);
  const queryLng = computed(() => filters.value.lng);
  const queryDistance = computed(() => debouncedDistanceKm.value);
  const queryMinPowerKw = computed(() =>
    filters.value.minPowerKw !== null && filters.value.minPowerKw > 0
      ? filters.value.minPowerKw
      : undefined,
  );
  const queryConnectors = computed(() =>
    filters.value.connectors.length > 0
      ? [...filters.value.connectors].sort().join(",")
      : undefined,
  );
  const queryOperationalOnly = computed(() => filters.value.operationalOnly);

  const {
    data: stations,
    status: stationsStatus,
    error: stationsError,
    refresh: refreshStations,
  } = await useFetch<ChargingStation[]>("/api/stations", {
    query: {
      lat: queryLat,
      lng: queryLng,
      distance: queryDistance,
      minPowerKw: queryMinPowerKw,
      connectors: queryConnectors,
      operationalOnly: queryOperationalOnly,
    },
  });

  return {
    filters,
    isFiltersOpen,
    recenterKey,
    stations,
    stationsStatus,
    stationsError,
    refreshStations,
    suggestions,
    isSearching,
    isLocating,
    locationError,
    selectSuggestion,
    submitSearch,
    locateMe,
  };
}

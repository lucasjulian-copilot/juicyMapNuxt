<script setup lang="ts">
useSeoMeta({
  title: "JuicyMap — Trouver une station de recharge",
  description:
    "Carte interactive des bornes de recharge électrique : recherchez par ville, rayon, puissance minimale et type de connecteur.",
});

const {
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
} = await useStationFilters();

const isStationListOpen = ref(false);

const stationsList = computed(() => stations.value ?? []);

const counterLabel = computed(() => {
  if (stationsError.value) {
    return "Erreur de chargement des bornes";
  }
  if (stationsStatus.value === "pending") {
    return "Recherche des bornes en cours…";
  }
  const count = stationsList.value.length;
  return `${count} borne${count > 1 ? "s" : ""} trouvée${count > 1 ? "s" : ""}`;
});

const statusDotVariant = computed<"success" | "warning" | "error">(() => {
  if (stationsError.value) return "error";
  if (stationsStatus.value === "pending") return "warning";
  return "success";
});

const slideoverDescription = computed(() => {
  const count = stationsList.value.length;
  if (stationsError.value) {
    return "Impossible de récupérer les bornes pour le moment.";
  }
  return `${count} borne${count > 1 ? "s" : ""} dans un rayon de ${filters.value.distanceKm} km.`;
});
</script>

<template>
  <div class="relative min-h-screen w-full">
    <h1 class="sr-only">Carte des bornes de recharge JuicyMap</h1>

    <OrganismsVerticalSidebar
      :filters-open="isFiltersOpen"
      @toggle-filters="isFiltersOpen = !isFiltersOpen"
    />

    <OrganismsStationFiltersPanel
      v-if="isFiltersOpen"
      v-model="filters"
      :locating="isLocating"
      :searching="isSearching"
      :suggestions="suggestions"
      :location-error="locationError"
      class="fixed top-20 left-16 sm:left-20 z-[1000] max-h-[calc(100vh-6rem)] overflow-y-auto"
      @search-submit="submitSearch"
      @select-suggestion="selectSuggestion"
      @locate-me="locateMe"
    />

    <MapChargingMap
      :lat="filters.lat"
      :lng="filters.lng"
      :recenter-key="recenterKey"
      :stations="stationsList"
      class="min-h-screen h-screen w-full"
    />

    <div class="fixed bottom-9 right-4 z-[1000]">
      <button
        type="button"
        aria-haspopup="dialog"
        :aria-expanded="isStationListOpen"
        class="inline-flex items-center gap-2.5 rounded-full border border-default bg-default px-4 py-2.5 text-sm font-medium text-highlighted shadow-lg transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 cursor-pointer"
        @click="isStationListOpen = true"
      >
        <AtomsStatusDot
          :status="statusDotVariant"
          size="sm"
          :pulse="stationsStatus === 'pending'"
        />
        <span aria-live="polite" aria-atomic="true">
          {{ counterLabel }}
        </span>
        <UIcon
          name="i-lucide-list"
          class="size-4 text-muted shrink-0"
          aria-hidden="true"
        />
      </button>
    </div>

    <USlideover
      v-model:open="isStationListOpen"
      title="Liste des bornes"
      :description="slideoverDescription"
    >
      <template #body>
        <div
          v-if="stationsError"
          role="alert"
          class="flex flex-col gap-3 rounded-lg border border-error/30 bg-error/10 p-4"
        >
          <Typography as="p" size="sm" color="error">
            Une erreur est survenue lors du chargement des bornes de recharge.
          </Typography>
          <div>
            <AtomsButton
              variant="secondary"
              size="sm"
              label="Réessayer"
              @click="refreshStations()"
            />
          </div>
        </div>

        <div
          v-else-if="stationsStatus === 'pending' && stationsList.length === 0"
          role="status"
          aria-live="polite"
          class="flex items-center gap-2 py-8 justify-center text-muted"
        >
          <UIcon name="i-lucide-loader-circle" class="size-5 animate-spin" aria-hidden="true" />
          <Typography as="p" size="sm" color="muted">
            Chargement des bornes à proximité…
          </Typography>
        </div>

        <div
          v-else-if="stationsList.length === 0"
          class="py-8 text-center"
        >
          <Typography as="p" size="sm" color="muted">
            Aucune borne ne correspond à vos critères dans ce rayon. Essayez d'élargir la distance ou d'ajuster vos filtres.
          </Typography>
        </div>

        <ul
          v-else
          aria-label="Bornes de recharge trouvées"
          class="flex flex-col gap-3"
        >
          <li v-for="station in stationsList" :key="station.id">
            <StationCard
              :title="station.title"
              :town="[station.address, station.town].filter(Boolean).join(' · ')"
              :max-power-k-w="station.maxPowerKw"
              :points-count="station.pointsCount"
            />
          </li>
        </ul>
      </template>
    </USlideover>
  </div>
</template>

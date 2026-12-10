<script setup lang="ts">
import { computed, ref, watch } from "vue";
import type { ConnectorType, StationFilters } from "#shared/types/station";
import type { GeocodeSuggestion } from "~/components/molecules/SearchHeader/SearchHeader.vue";

export interface StationFiltersPanelProps {
  modelValue: StationFilters;
  defaultExpanded?: boolean;
  locating?: boolean;
  searching?: boolean;
  suggestions?: GeocodeSuggestion[];
  locationError?: string | null;
}

export type StationFiltersPanelEmits = {
  "update:modelValue": [value: StationFilters];
  searchSubmit: [query: string];
  selectSuggestion: [suggestion: GeocodeSuggestion];
  locateMe: [];
};

const props = withDefaults(defineProps<StationFiltersPanelProps>(), {
  defaultExpanded: true,
  locating: false,
  searching: false,
  suggestions: () => [],
  locationError: null,
});

const emit = defineEmits<StationFiltersPanelEmits>();

const isExpanded = ref(props.defaultExpanded);
const latestModel = ref<StationFilters>({
  ...props.modelValue,
  connectors: [...props.modelValue.connectors],
});

watch(
  () => props.modelValue,
  (value) => {
    latestModel.value = {
      ...value,
      connectors: [...value.connectors],
    };
  },
  { deep: true },
);

function updateFilter<K extends keyof StationFilters>(key: K, value: StationFilters[K]) {
  const next: StationFilters = {
    ...latestModel.value,
    [key]: value,
  };
  latestModel.value = {
    ...next,
    connectors: [...next.connectors],
  };
  emit("update:modelValue", next);
}

const searchQuery = computed({
  get: () => latestModel.value.searchQuery,
  set: (value: string) => updateFilter("searchQuery", value),
});

const distanceKm = computed({
  get: () => latestModel.value.distanceKm,
  set: (value: number) => updateFilter("distanceKm", value),
});

const minPowerKw = computed({
  get: () => latestModel.value.minPowerKw,
  set: (value: number | null) => updateFilter("minPowerKw", value),
});

const connectors = computed({
  get: () => latestModel.value.connectors,
  set: (value: ConnectorType[]) => updateFilter("connectors", value),
});

const operationalOnly = computed({
  get: () => latestModel.value.operationalOnly,
  set: (value: boolean) => updateFilter("operationalOnly", value),
});
</script>

<template>
  <section
    id="station-filters-panel"
    aria-label="Filtres des bornes de recharge"
    class="bg-default border border-default rounded-xl shadow-lg p-5 w-[356px] max-w-[calc(100vw-5rem)] flex flex-col gap-4"
  >
    <MoleculesSearchHeader
      v-model:query="searchQuery"
      :suggestions="suggestions"
      :loading="searching"
      @submit="emit('searchSubmit', $event)"
      @select-suggestion="emit('selectSuggestion', $event)"
    />

    <div class="flex flex-col gap-4">
      <button
        type="button"
        :aria-expanded="isExpanded"
        aria-controls="advanced-filters-body"
        class="flex w-full items-center justify-between py-1 text-left rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 cursor-pointer"
        @click="isExpanded = !isExpanded"
      >
        <Typography as="span" size="sm" weight="medium" color="highlighted">
          Plus de filtres
        </Typography>
        <UIcon
          :name="isExpanded ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
          class="size-4 text-highlighted shrink-0"
          aria-hidden="true"
        />
      </button>

      <div
        v-if="isExpanded"
        id="advanced-filters-body"
        class="flex flex-col gap-4"
      >
        <MoleculesRadiusSelector v-model="distanceKm" />

        <hr class="border-default">

        <MoleculesPowerSelector v-model="minPowerKw" />

        <hr class="border-default">

        <MoleculesConnectorGrid v-model="connectors" />

        <hr class="border-default">

        <MoleculesOperationalToggleRow v-model="operationalOnly" />
      </div>
    </div>

    <div class="flex flex-col gap-2 pt-1">
      <div
        v-if="locationError"
        role="alert"
        class="rounded-lg border border-error/30 bg-error/10 px-3 py-2"
      >
        <Typography as="p" size="xs" color="error">
          {{ locationError }}
        </Typography>
      </div>

      <AtomsButton
        variant="primary"
        size="lg"
        block
        icon="i-lucide-locate-fixed"
        label="Autour de moi →"
        :loading="locating"
        @click="emit('locateMe')"
      />
    </div>
  </section>
</template>

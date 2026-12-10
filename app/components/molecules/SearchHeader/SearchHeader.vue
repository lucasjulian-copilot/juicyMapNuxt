<script setup lang="ts">
export interface GeocodeSuggestion {
  label: string;
  city?: string;
  postcode?: string;
  lat: number;
  lng: number;
}

export interface SearchHeaderProps {
  eyebrow?: string;
  title?: string;
  placeholder?: string;
  suggestions?: GeocodeSuggestion[];
  loading?: boolean;
}

export type SearchHeaderEmits = {
  submit: [query: string];
  selectSuggestion: [suggestion: GeocodeSuggestion];
};

withDefaults(defineProps<SearchHeaderProps>(), {
  eyebrow: "BORNES DE RECHARGE",
  title: "Trouver une station",
  placeholder: "Rechercher une ville, adresse...",
  suggestions: () => [],
  loading: false,
});

const emit = defineEmits<SearchHeaderEmits>();
const query = defineModel<string>("query", { default: "" });

function handleSubmit(value: string) {
  emit("submit", value);
}

function handleSelect(item: GeocodeSuggestion) {
  emit("selectSuggestion", item);
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex flex-col gap-0.5">
      <Typography
        as="p"
        size="xs"
        weight="semibold"
        tracking="wider"
        color="muted"
        class="uppercase"
      >
        {{ eyebrow }}
      </Typography>
      <Typography
        as="h2"
        size="xl"
        weight="bold"
        tracking="tight"
        color="highlighted"
      >
        {{ title }}
      </Typography>
    </div>

    <div class="relative">
      <AtomsInput
        v-model="query"
        :placeholder="placeholder"
        icon="i-lucide-search"
        aria-label="Rechercher une ville ou une adresse"
        clearable
        @submit="handleSubmit"
      />

      <div
        v-if="loading"
        class="absolute left-0 right-0 top-full z-30 mt-1.5 flex items-center gap-2 rounded-lg border border-default bg-default px-3 py-2 shadow-lg"
        role="status"
        aria-live="polite"
      >
        <UIcon name="i-lucide-loader-circle" class="size-4 animate-spin text-muted" aria-hidden="true" />
        <Typography as="span" size="xs" color="muted">
          Recherche d'adresse...
        </Typography>
      </div>

      <ul
        v-else-if="suggestions.length > 0"
        role="listbox"
        aria-label="Suggestions d'adresses"
        class="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-56 overflow-y-auto rounded-lg border border-default bg-default py-1 shadow-lg"
      >
        <li
          v-for="item in suggestions"
          :key="`${item.label}-${item.lat}-${item.lng}`"
          role="option"
          aria-selected="false"
        >
          <button
            type="button"
            class="flex w-full items-start gap-2 px-3 py-2 text-left transition-colors hover:bg-muted focus-visible:bg-muted focus-visible:outline-none cursor-pointer"
            @click="handleSelect(item)"
          >
            <UIcon name="i-lucide-map-pin" class="mt-0.5 size-4 shrink-0 text-muted" aria-hidden="true" />
            <span class="flex min-w-0 flex-col">
              <Typography as="span" size="xs" weight="medium" color="highlighted" truncate>
                {{ item.label }}
              </Typography>
              <Typography
                v-if="item.city || item.postcode"
                as="span"
                size="xs"
                color="muted"
                truncate
              >
                {{ [item.postcode, item.city].filter(Boolean).join(" ") }}
              </Typography>
            </span>
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

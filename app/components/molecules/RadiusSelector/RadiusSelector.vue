<script setup lang="ts">
export interface RadiusSelectorProps {
  presets?: number[];
  min?: number;
  max?: number;
}

withDefaults(defineProps<RadiusSelectorProps>(), {
  presets: () => [5, 10, 20, 50],
  min: 1,
  max: 50,
});

const model = defineModel<number>({ default: 10 });
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex items-center justify-between gap-2">
      <Typography
        as="span"
        size="xs"
        weight="semibold"
        tracking="wider"
        color="muted"
        class="uppercase"
      >
        RAYON DE RECHERCHE
      </Typography>
      <Typography as="span" size="sm" weight="normal" color="highlighted">
        <strong class="font-bold">{{ model }}</strong> km
      </Typography>
    </div>

    <AtomsSlider
      v-model="model"
      :min="min"
      :max="max"
      :step="1"
      aria-label="Rayon de recherche en kilomètres"
    />

    <div class="grid grid-cols-4 gap-2">
      <AtomsChip
        v-for="km in presets"
        :key="km"
        :label="`${km} km`"
        :active="model === km"
        @click="model = km"
      />
    </div>
  </div>
</template>

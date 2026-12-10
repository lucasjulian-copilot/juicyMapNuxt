<script setup lang="ts">
import { computed } from "vue";

interface PowerOption {
  label: string;
  value: number | null;
}

const POWER_OPTIONS: PowerOption[] = [
  { label: "Toutes", value: null },
  { label: "≥ 22 kW", value: 22 },
  { label: "≥ 50 kW", value: 50 },
  { label: "≥ 150 kW", value: 150 },
];

const model = defineModel<number | null>({ default: null });

const selectedLabel = computed(() => {
  const match = POWER_OPTIONS.find((option) => option.value === model.value);
  return match ? match.label : model.value ? `≥ ${model.value} kW` : "Toutes";
});
</script>

<template>
  <div class="flex flex-col gap-2.5">
    <div class="flex items-center justify-between gap-2">
      <Typography
        as="span"
        size="xs"
        weight="semibold"
        tracking="wider"
        color="muted"
        class="uppercase"
      >
        PUISSANCE MINIMALE
      </Typography>
      <Typography as="span" size="xs" weight="bold" color="highlighted">
        {{ selectedLabel }}
      </Typography>
    </div>

    <div class="grid grid-cols-4 gap-2" role="group" aria-label="Puissance minimale">
      <AtomsChip
        v-for="option in POWER_OPTIONS"
        :key="option.label"
        :label="option.label"
        :active="model === option.value"
        @click="model = option.value"
      />
    </div>
  </div>
</template>

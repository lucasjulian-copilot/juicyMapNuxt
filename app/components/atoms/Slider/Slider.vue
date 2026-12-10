<script setup lang="ts">
export interface SliderProps {
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<SliderProps>(), {
  min: 1,
  max: 50,
  step: 1,
  disabled: false,
  ariaLabel: undefined,
});

const model = defineModel<number>({ default: 10 });
</script>

<template>
  <USlider
    v-model="model"
    :min="min"
    :max="max"
    :step="step"
    :disabled="disabled"
    :aria-label="ariaLabel"
    color="primary"
    :ui="{
      track: 'bg-zinc-200 h-1.5',
      range: 'bg-primary',
      thumb: 'bg-primary ring-0 size-4 shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950',
    }"
  />
</template>

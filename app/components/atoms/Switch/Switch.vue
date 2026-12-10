<script setup lang="ts">
defineOptions({ inheritAttrs: false });

export interface SwitchProps {
  disabled?: boolean;
  ariaLabel?: string;
  id?: string;
}

const props = withDefaults(defineProps<SwitchProps>(), {
  disabled: false,
  ariaLabel: undefined,
  id: undefined,
});

const model = defineModel<boolean>({ default: false });
</script>

<template>
  <USwitch
    :id="id"
    v-model="model"
    :disabled="disabled"
    :aria-label="ariaLabel"
    color="primary"
    size="xl"
    checked-icon="i-lucide-check"
    :ui="{
      base: 'data-[state=checked]:bg-primary data-[state=unchecked]:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950',
      thumb: 'data-[state=checked]:bg-zinc-950 data-[state=unchecked]:bg-white shadow-xs',
      icon: 'group-data-[state=checked]:text-primary',
    }"
  />
</template>

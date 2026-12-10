<script setup lang="ts">
import { computed } from "vue";

export type AtomButtonVariant = "primary" | "secondary" | "ghost";
export type AtomButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  label?: string;
  variant?: AtomButtonVariant;
  size?: AtomButtonSize;
  block?: boolean;
  loading?: boolean;
  disabled?: boolean;
  icon?: string;
  trailingIcon?: string;
  type?: "button" | "submit" | "reset";
}

export type ButtonEmits = {
  click: [event: MouseEvent];
};

const props = withDefaults(defineProps<ButtonProps>(), {
  label: undefined,
  variant: "primary",
  size: "lg",
  block: false,
  loading: false,
  disabled: false,
  icon: undefined,
  trailingIcon: undefined,
  type: "button",
});

const emit = defineEmits<ButtonEmits>();

const variantConfig: Record<
  AtomButtonVariant,
  { color: "primary" | "neutral"; variant: "solid" | "outline" | "ghost"; baseClass: string }
> = {
  primary: {
    color: "primary",
    variant: "solid",
    baseClass:
      "rounded-lg font-semibold text-zinc-950 bg-primary hover:bg-juicy-400 active:bg-juicy-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950",
  },
  secondary: {
    color: "neutral",
    variant: "outline",
    baseClass:
      "rounded-lg font-medium text-highlighted bg-default ring-default hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950",
  },
  ghost: {
    color: "neutral",
    variant: "ghost",
    baseClass:
      "rounded-lg font-medium text-highlighted hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950",
  },
};

const sizeClassMap: Record<AtomButtonSize, string> = {
  sm: "py-1.5 text-xs",
  md: "py-2 text-sm",
  lg: "py-3 text-sm",
};

const currentConfig = computed(() => variantConfig[props.variant]);
const uiConfig = computed(() => ({
  base: `${currentConfig.value.baseClass} ${sizeClassMap[props.size]}`,
}));
</script>

<template>
  <UButton
    :type="type"
    :label="label"
    :color="currentConfig.color"
    :variant="currentConfig.variant"
    :size="size"
    :block="block"
    :loading="loading"
    :disabled="disabled"
    :icon="icon"
    :trailing-icon="trailingIcon"
    :ui="uiConfig"
    @click="emit('click', $event)"
  >
    <slot />
  </UButton>
</template>

<script setup lang="ts">
import { computed } from "vue";

export interface ChipProps {
  label: string;
  active?: boolean;
  disabled?: boolean;
}

export type ChipEmits = {
  click: [event: MouseEvent];
};

const props = withDefaults(defineProps<ChipProps>(), {
  active: false,
  disabled: false,
});

const emit = defineEmits<ChipEmits>();

const stateClasses: Record<"active" | "inactive", string> = {
  active: "bg-primary border border-primary text-zinc-950 font-semibold shadow-xs hover:bg-juicy-400",
  inactive: "bg-default border border-default text-highlighted font-medium hover:bg-muted",
};

const chipClasses = computed(() => [
  "rounded-lg px-1.5 py-2 text-xs text-center whitespace-nowrap transition-colors",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950",
  stateClasses[props.active ? "active" : "inactive"],
  props.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
]);

function handleClick(event: MouseEvent) {
  if (props.disabled) return;
  emit("click", event);
}
</script>

<template>
  <button
    type="button"
    :aria-pressed="active"
    :disabled="disabled"
    :aria-disabled="disabled ? 'true' : undefined"
    :class="chipClasses"
    @click="handleClick"
  >
    <Typography
      as="span"
      size="xs"
      :weight="active ? 'semibold' : 'medium'"
      color="highlighted"
    >
      {{ label }}
    </Typography>
  </button>
</template>

<script setup lang="ts">
import { computed } from "vue";

export type StatusDotStatus = "success" | "warning" | "error" | "neutral";
export type StatusDotSize = "sm" | "md";

export interface StatusDotProps {
  status?: StatusDotStatus;
  size?: StatusDotSize;
  pulse?: boolean;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<StatusDotProps>(), {
  status: "success",
  size: "md",
  pulse: false,
  ariaLabel: undefined,
});

const statusClasses: Record<StatusDotStatus, string> = {
  success: "bg-status-success",
  warning: "bg-primary",
  error: "bg-error",
  neutral: "bg-zinc-400",
};

const sizeClasses: Record<StatusDotSize, string> = {
  sm: "size-2",
  md: "size-2.5",
};

const dotClasses = computed(() => [
  "rounded-full inline-block shrink-0",
  statusClasses[props.status],
  sizeClasses[props.size],
  props.pulse ? "animate-pulse" : "",
]);
</script>

<template>
  <span
    :class="dotClasses"
    :role="ariaLabel ? 'status' : undefined"
    :aria-label="ariaLabel"
    :aria-hidden="ariaLabel ? undefined : 'true'"
  />
</template>

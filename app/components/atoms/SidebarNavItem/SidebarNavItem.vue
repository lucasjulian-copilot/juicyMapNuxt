<script setup lang="ts">
import { computed } from "vue";

defineOptions({ inheritAttrs: false });

export interface SidebarNavItemProps {
  icon: string;
  label: string;
  active?: boolean;
  disabled?: boolean;
  badgeText?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
}

export type SidebarNavItemEmits = {
  click: [event: MouseEvent];
};

const props = withDefaults(defineProps<SidebarNavItemProps>(), {
  active: false,
  disabled: false,
  badgeText: undefined,
  ariaExpanded: undefined,
  ariaControls: undefined,
});

const emit = defineEmits<SidebarNavItemEmits>();

const stateClasses: Record<"active" | "inactive" | "disabled", string> = {
  active: "bg-primary text-zinc-950 hover:bg-juicy-400 cursor-pointer",
  inactive: "bg-transparent text-highlighted hover:bg-zinc-100 cursor-pointer",
  disabled: "opacity-45 cursor-not-allowed text-muted",
};

const buttonClasses = computed(() => {
  const state = props.disabled ? "disabled" : props.active ? "active" : "inactive";
  return [
    "size-10 rounded-lg inline-flex items-center justify-center transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950",
    stateClasses[state],
  ];
});

const tooltipText = computed(() =>
  props.badgeText ? `${props.label} (${props.badgeText})` : props.label,
);

function handleClick(event: MouseEvent) {
  if (props.disabled) return;
  emit("click", event);
}
</script>

<template>
  <UTooltip :text="tooltipText" :content="{ side: 'right' }">
    <span class="inline-flex">
      <button
        type="button"
        v-bind="$attrs"
        :disabled="disabled"
        :aria-disabled="disabled ? 'true' : undefined"
        :aria-label="label"
        :aria-pressed="ariaExpanded === undefined ? active : undefined"
        :aria-expanded="ariaExpanded"
        :aria-controls="ariaControls"
        :class="buttonClasses"
        @click="handleClick"
      >
        <UIcon :name="icon" class="size-5 shrink-0" aria-hidden="true" />
      </button>
    </span>
  </UTooltip>
</template>

<script setup lang="ts">
import { computed, useId } from "vue";

export interface CheckboxCardProps {
  label: string;
  value?: string;
  disabled?: boolean;
  id?: string;
}

const props = withDefaults(defineProps<CheckboxCardProps>(), {
  value: undefined,
  disabled: false,
  id: undefined,
});

const model = defineModel<boolean>({ default: false });
const fallbackId = useId();
const inputId = computed(() => props.id ?? fallbackId);

const cardStateClasses: Record<"checked" | "unchecked", string> = {
  checked: "border-primary bg-juicy-50/70",
  unchecked: "border-default bg-default hover:bg-muted",
};

const boxStateClasses: Record<"checked" | "unchecked", string> = {
  checked: "bg-primary border-primary text-zinc-950",
  unchecked: "bg-default border-zinc-300 text-transparent",
};

const cardClasses = computed(() => [
  "rounded-lg border px-3 py-2.5 flex items-center gap-2.5 select-none transition-colors",
  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-zinc-950",
  cardStateClasses[model.value ? "checked" : "unchecked"],
  props.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
]);

const boxClasses = computed(() => [
  "size-4 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors",
  boxStateClasses[model.value ? "checked" : "unchecked"],
]);
</script>

<template>
  <label :for="inputId" :class="cardClasses">
    <input
      :id="inputId"
      v-model="model"
      type="checkbox"
      :value="value"
      :disabled="disabled"
      class="sr-only"
    >
    <span :class="boxClasses" aria-hidden="true">
      <UIcon
        v-if="model"
        name="i-lucide-check"
        class="size-3"
        aria-hidden="true"
      />
    </span>
    <Typography as="span" size="xs" weight="medium" color="highlighted" class="truncate">
      {{ label }}
    </Typography>
  </label>
</template>

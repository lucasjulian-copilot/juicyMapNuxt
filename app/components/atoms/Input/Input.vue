<script setup lang="ts">
defineOptions({ inheritAttrs: false });

export interface InputProps {
  placeholder?: string;
  icon?: string;
  disabled?: boolean;
  clearable?: boolean;
  ariaLabel?: string;
  name?: string;
  id?: string;
}

export type InputEmits = {
  submit: [value: string];
  clear: [];
};

const props = withDefaults(defineProps<InputProps>(), {
  placeholder: "",
  icon: "i-lucide-search",
  disabled: false,
  clearable: false,
  ariaLabel: undefined,
  name: undefined,
  id: undefined,
});

const emit = defineEmits<InputEmits>();
const model = defineModel<string>({ default: "" });

function handleClear() {
  model.value = "";
  emit("clear");
}

function handleEnter() {
  emit("submit", model.value);
}
</script>

<template>
  <UInput
    :id="id"
    v-model="model"
    :name="name"
    :placeholder="placeholder"
    :icon="icon"
    :disabled="disabled"
    :aria-label="ariaLabel"
    size="lg"
    variant="outline"
    color="neutral"
    class="w-full"
    :ui="{
      base: 'bg-muted ring-1 ring-inset ring-zinc-200 rounded-lg text-highlighted placeholder:text-muted focus-visible:ring-2 focus-visible:ring-zinc-950',
      leadingIcon: 'text-muted',
    }"
    @keydown.enter.prevent="handleEnter"
  >
    <template v-if="clearable && model.length > 0 && !disabled" #trailing>
      <button
        type="button"
        aria-label="Effacer la saisie"
        class="inline-flex items-center justify-center size-5 rounded-full text-muted hover:text-highlighted hover:bg-zinc-200/70 transition-colors focus-visible:outline-2 focus-visible:outline-zinc-950 cursor-pointer"
        @click="handleClear"
      >
        <UIcon name="i-lucide-x" class="size-3.5" aria-hidden="true" />
      </button>
    </template>
  </UInput>
</template>

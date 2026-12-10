<script setup lang="ts">
import { computed } from "vue";
import logoSmall from "~/assets/images/logo_small.svg";

export type LogoSize = "sm" | "md" | "lg";

export interface LogoProps {
  size?: LogoSize;
  to?: string | null;
  label?: string;
}

const props = withDefaults(defineProps<LogoProps>(), {
  size: "md",
  to: "/",
  label: "JuicyMap — Accueil",
});

const sizeClasses: Record<LogoSize, string> = {
  sm: "size-8 rounded-lg",
  md: "size-9 rounded-lg",
  lg: "size-[42px] rounded-xl",
};

const sizePixels: Record<LogoSize, number> = {
  sm: 32,
  md: 36,
  lg: 42,
};

const dimension = computed(() => sizePixels[props.size]);
const imgClasses = computed(() => ["block shrink-0", sizeClasses[props.size]]);
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :aria-label="label"
    class="inline-flex items-center justify-center shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
  >
    <NuxtImg
      :src="logoSmall"
      alt=""
      aria-hidden="true"
      :width="dimension"
      :height="dimension"
      :class="imgClasses"
    />
  </NuxtLink>
  <span
    v-else
    class="inline-flex items-center justify-center shrink-0"
  >
    <NuxtImg
      :src="logoSmall"
      :alt="label"
      :width="dimension"
      :height="dimension"
      :class="imgClasses"
    />
  </span>
</template>

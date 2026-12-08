<script setup lang="ts">
import logoSmall from "~/assets/images/logo_small.svg";

export interface NavItem {
  label: string;
  to: string;
}

interface Props {
  leftItems?: NavItem[];
  rightItems?: NavItem[];
}

withDefaults(defineProps<Props>(), {
  leftItems: () => [
    { label: "Carte", to: "/" },
    { label: "Bornes", to: "/stations" },
  ],
  rightItems: () => [
    { label: "À propos", to: "/about" },
    { label: "Contact", to: "/contact" },
  ],
});
</script>

<template>
  <header class="fixed top-4 left-0 right-0 z-[1000] flex justify-center px-4 pointer-events-none">
    <nav
      aria-label="Navigation principale"
      class="pointer-events-auto flex items-center justify-center gap-6 bg-white text-zinc-950 h-16 px-7 w-fit rounded-[4px] shadow-md border border-zinc-200/80"
    >
      <!-- Menu gauche -->
      <div class="flex items-center gap-6">
        <NuxtLink
          v-for="item in leftItems"
          :key="item.to"
          :to="item.to"
          class="text-xs font-semibold uppercase tracking-wider text-zinc-900 hover:text-juicy-600 transition-colors whitespace-nowrap"
        >
          {{ item.label }}
        </NuxtLink>
      </div>

      <!-- Logo central -->
      <NuxtLink to="/" class="mx-2 shrink-0 flex items-center" aria-label="Accueil">
        <NuxtImg
          :src="logoSmall"
          alt="JuicyMap logo"
          width="42"
          height="42"
          class="rounded-xl"
        />
      </NuxtLink>

      <!-- Menu droite -->
      <div class="flex items-center gap-6">
        <NuxtLink
          v-for="item in rightItems"
          :key="item.to"
          :to="item.to"
          class="text-xs font-semibold uppercase tracking-wider text-zinc-900 hover:text-juicy-600 transition-colors whitespace-nowrap"
        >
          {{ item.label }}
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>

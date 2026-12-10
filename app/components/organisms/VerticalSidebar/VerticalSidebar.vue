<script setup lang="ts">
export interface VerticalSidebarProps {
  filtersOpen?: boolean;
}

export type VerticalSidebarEmits = {
  toggleFilters: [];
};

withDefaults(defineProps<VerticalSidebarProps>(), {
  filtersOpen: true,
});

const emit = defineEmits<VerticalSidebarEmits>();
</script>

<template>
  <aside
    aria-label="Outils de carte"
    class="fixed top-0 left-0 bottom-0 z-[1000] w-14 sm:w-16 bg-default border-r border-default py-3"
  >
    <nav
      aria-label="Menu latéral"
      class="flex h-full flex-col items-center justify-between"
    >
      <div class="flex flex-col items-center gap-3">
        <AtomsLogo size="md" />

        <div class="h-px w-8 bg-border" aria-hidden="true" />

        <div class="flex flex-col items-center gap-2">
          <AtomsSidebarNavItem
            icon="i-lucide-sliders-horizontal"
            label="Filtres"
            :active="filtersOpen"
            :aria-expanded="filtersOpen"
            aria-controls="station-filters-panel"
            @click="emit('toggleFilters')"
          />

          <AtomsSidebarNavItem
            icon="i-lucide-bookmark"
            label="Favoris"
            badge-text="À venir"
            :disabled="true"
          />
        </div>
      </div>

      <div class="flex flex-col items-center gap-2">
        <AtomsSidebarNavItem
          icon="i-lucide-settings"
          label="Paramètres"
          badge-text="À venir"
          :disabled="true"
        />

        <AtomsSidebarNavItem
          icon="i-lucide-log-in"
          label="Connexion"
          badge-text="À venir"
          :disabled="true"
        />
      </div>
    </nav>
  </aside>
</template>

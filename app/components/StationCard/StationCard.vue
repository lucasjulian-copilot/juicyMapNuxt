<script setup lang="ts">
defineProps<{
  title?: string;
  town?: string;
  maxPowerKW: number | null;
  pointsCount: number;
}>();
</script>

<template>
  <UCard class="w-full">
    <template #header>
      <div class="text-highlighted font-semibold">{{ title }}</div>
      <div class="mt-1 text-muted text-sm">{{ town }}</div>

      <UBadge v-if="maxPowerKW" class="mt-2" color="primary" variant="solid" size="sm"
        >{{ maxPowerKW }} kW</UBadge
      >
    </template>
    <template #footer>
      <div class="text-muted text-sm">
        {{ pointsCount }} borne{{ pointsCount > 1 ? "s" : "" }}
      </div>
    </template>
  </UCard>
</template>

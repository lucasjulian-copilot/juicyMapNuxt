<template>
  <div class="space-y-4">
    <div class="relative">
      <UCard
        v-if="currentPosition"
        class="absolute top-4 left-14 right-4 z-[1000] max-w-sm"
      >
        <Typography as="h1" size="xl" weight="black">
          {{ stations?.length ?? 0 }} bornes trouvées
        </Typography>
        <p class="font-semibold">Votre position actuelle</p>
        <p class="text-sm text-muted">
          Lat : {{ currentPosition.lat.toFixed(4) }} · Lng :
          {{ currentPosition.lng.toFixed(4) }}
        </p>
      </UCard>

      <MapChargingMap
        :lat="currentPosition.lat"
        :lng="currentPosition.lng"
        :stations="stations"
      />
    </div>

    <!-- <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <StationCard
        v-for="station in stations"
        :key="station.ID"
        :title="station.AddressInfo?.Title"
        :town="station.AddressInfo?.Town"
        :maxPowerKW="station.Connections?.[0]?.PowerKW ?? null"
        :pointsCount="station.NumberOfPoints ?? 0"
      />
    </div> -->
  </div>
</template>

<script setup lang="ts">
const currentPosition = ref({ lat: 48.8566, lng: 2.3522 });
const { data: stations } = await useFetch("/api/stations", {
  query: currentPosition,
});

onMounted(() => {
  navigator.geolocation?.getCurrentPosition((position) => {
    currentPosition.value = {
      lat: position.coords.latitude,
      lng: position.coords.longitude,
    };
  });
});
</script>

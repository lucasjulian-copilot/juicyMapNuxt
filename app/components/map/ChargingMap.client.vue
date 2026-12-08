<script setup lang="ts">
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { OpenChargeMapPoi } from "~~/server/api/stations.get";

const mapContainer = ref<HTMLElement | null>(null);
const map = shallowRef<L.Map | null>(null);
const markersLayer = shallowRef<L.LayerGroup | null>(null);
let resizeObserver: ResizeObserver | null = null;

interface Props {
  lat?: number;
  lng?: number;
  stations?: Array<OpenChargeMapPoi>;
}

const props = withDefaults(defineProps<Props>(), {
  lat: 48.8566,
  lng: 2.3522,
});

const renderMarkers = () => {
  if (!markersLayer.value) return;
  markersLayer.value.clearLayers();

  for (const station of props.stations ?? []) {
    const lat = station.AddressInfo?.Latitude;
    const lng = station.AddressInfo?.Longitude;
    if (lat !== undefined && lng !== undefined) {
      const marker = L.circleMarker([lat, lng], {
        radius: 8,
        color: "#D99B00",
        fillColor: "#F5B000",
        fillOpacity: 0.9,
      }).bindPopup(
        `<strong>${station.AddressInfo?.Title ?? "Borne"}</strong><br/>${station.AddressInfo?.AddressLine1 ?? ""}`,
      );
      markersLayer.value.addLayer(marker);
    }
  }
};

const initMap = async () => {
  await nextTick();
  if (!mapContainer.value || map.value) return;

  const initialLat = Number.isFinite(props.lat) ? props.lat : 48.8566;
  const initialLng = Number.isFinite(props.lng) ? props.lng : 2.3522;

  map.value = L.map(mapContainer.value).setView([initialLat, initialLng], 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map.value);

  markersLayer.value = L.layerGroup().addTo(map.value);
  renderMarkers();

  // Force Leaflet à recalculer la taille dès que le conteneur est prêt ou redimensionné
  map.value.whenReady(() => {
    map.value?.invalidateSize();
  });

  resizeObserver = new ResizeObserver(() => {
    map.value?.invalidateSize();
  });
  resizeObserver.observe(mapContainer.value);
};

onMounted(() => {
  initMap();
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  resizeObserver = null;
  map.value?.remove();
  map.value = null;
  markersLayer.value = null;
});

watch(
  () => [props.lat, props.lng],
  ([newLat, newLng]) => {
    if (!map.value || !Number.isFinite(newLat) || !Number.isFinite(newLng))
      return;
    map.value.flyTo([newLat as number, newLng as number], map.value.getZoom());
  },
);

watch(() => props.stations, renderMarkers);
</script>

<template>
  <div ref="mapContainer" class="h-[600px] min-h-[100vh] w-full rounded-lg" />
</template>

<script setup lang="ts">
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { ChargingStation } from "#shared/types/station";

interface Props {
  lat?: number;
  lng?: number;
  stations?: ChargingStation[];
  recenterKey?: number;
}

const props = withDefaults(defineProps<Props>(), {
  lat: 48.8566,
  lng: 2.3522,
  stations: () => [],
  recenterKey: 0,
});

const mapContainer = ref<HTMLElement | null>(null);
const map = shallowRef<L.Map | null>(null);
const markersLayer = shallowRef<L.LayerGroup | null>(null);
let resizeObserver: ResizeObserver | null = null;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getMarkerStyle(station: ChargingStation): L.CircleMarkerOptions {
  if (!station.isOperational) {
    return {
      radius: 8,
      color: "#52525B",
      fillColor: "#A1A1AA",
      weight: 2,
      fillOpacity: 0.85,
    };
  }

  if (station.maxPowerKw !== null && station.maxPowerKw >= 50) {
    return {
      radius: 9,
      color: "#CA9A04",
      fillColor: "#F5C518",
      weight: 2,
      fillOpacity: 0.95,
    };
  }

  return {
    radius: 8,
    color: "#16A34A",
    fillColor: "#22C55E",
    weight: 2,
    fillOpacity: 0.9,
  };
}

function buildPopupHtml(station: ChargingStation): string {
  const title = escapeHtml(station.title || "Station de recharge");
  const locationParts = [station.address, station.town]
    .map((part) => part?.trim())
    .filter((part): part is string => Boolean(part))
    .map(escapeHtml);
  const locationLine = locationParts.join(" · ");

  const statusText = escapeHtml(
    station.statusTitle || (station.isOperational ? "Opérationnelle" : "Statut inconnu"),
  );
  const powerBadge =
    station.maxPowerKw !== null && Number.isFinite(station.maxPowerKw)
      ? `${escapeHtml(String(station.maxPowerKw))} kW`
      : null;
  const pointsText =
    Number.isFinite(station.pointsCount) && station.pointsCount > 0
      ? `${station.pointsCount} point${station.pointsCount > 1 ? "s" : ""} de charge`
      : null;

  const metaParts = [statusText, powerBadge, pointsText].filter(
    (item): item is string => Boolean(item),
  );

  return [
    `<div class="text-xs leading-snug">`,
    `<strong class="block font-semibold">${title}</strong>`,
    locationLine ? `<div class="mt-0.5">${locationLine}</div>` : "",
    metaParts.length > 0 ? `<div class="mt-1 opacity-80">${metaParts.join(" · ")}</div>` : "",
    `</div>`,
  ].join("");
}

const renderMarkers = () => {
  if (!markersLayer.value) return;
  markersLayer.value.clearLayers();

  for (const station of props.stations ?? []) {
    if (!Number.isFinite(station.lat) || !Number.isFinite(station.lng)) {
      continue;
    }

    const marker = L.circleMarker(
      [station.lat, station.lng],
      getMarkerStyle(station),
    ).bindPopup(buildPopupHtml(station));

    markersLayer.value.addLayer(marker);
  }
};

const initMap = async () => {
  await nextTick();
  if (!mapContainer.value || map.value) return;

  const initialLat = Number.isFinite(props.lat) ? props.lat : 48.8566;
  const initialLng = Number.isFinite(props.lng) ? props.lng : 2.3522;

  map.value = L.map(mapContainer.value, { zoomControl: false }).setView(
    [initialLat, initialLng],
    12,
  );

  L.control.zoom({ position: "topright" }).addTo(map.value);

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
  () => [props.lat, props.lng, props.recenterKey] as const,
  ([newLat, newLng]) => {
    if (!map.value || !Number.isFinite(newLat) || !Number.isFinite(newLng)) {
      return;
    }
    map.value.flyTo([newLat, newLng], map.value.getZoom());
  },
);

watch(() => props.stations, renderMarkers);
</script>

<template>
  <div
    ref="mapContainer"
    class="min-h-screen h-screen w-full"
    role="region"
    aria-label="Carte interactive des bornes de recharge"
  />
</template>

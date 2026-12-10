import type { Meta, StoryObj } from "@storybook/vue3";
import type { ChargingStation } from "#shared/types/station";
import ChargingMap from "./ChargingMap.client.vue";

const sampleStations: ChargingStation[] = [
  {
    id: 101,
    title: "Superchargeur Paris Bercy",
    address: "210 Quai de Bercy",
    town: "Paris",
    lat: 48.8386,
    lng: 2.3822,
    pointsCount: 8,
    maxPowerKw: 150,
    isOperational: true,
    statusTitle: "Opérationnelle",
    connections: [
      { typeId: 33, title: "Combo CCS", powerKw: 150, quantity: 6 },
      { typeId: 25, title: "Type 2", powerKw: 22, quantity: 2 },
    ],
  },
  {
    id: 102,
    title: "Borne Voirie Belib' Bastille",
    address: "14 Rue de la Roquette",
    town: "Paris",
    lat: 48.8535,
    lng: 2.3712,
    pointsCount: 4,
    maxPowerKw: 22,
    isOperational: true,
    statusTitle: "Opérationnelle",
    connections: [
      { typeId: 25, title: "Type 2", powerKw: 22, quantity: 2 },
      { typeId: 28, title: "Domestique", powerKw: 3.7, quantity: 2 },
    ],
  },
  {
    id: 103,
    title: "Station Ionity Porte d'Orléans",
    address: "4 Avenue Ernest Reyer",
    town: "Paris",
    lat: 48.8224,
    lng: 2.3256,
    pointsCount: 2,
    maxPowerKw: 50,
    isOperational: false,
    statusTitle: "Hors service",
    connections: [
      { typeId: 33, title: "Combo CCS", powerKw: 50, quantity: 1 },
      { typeId: 2, title: "CHAdeMO", powerKw: 50, quantity: 1 },
    ],
  },
];

const meta: Meta<typeof ChargingMap> = {
  title: "Maps/ChargingMap",
  component: ChargingMap,
  argTypes: {
    lat: { control: "number" },
    lng: { control: "number" },
    recenterKey: { control: "number" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Carte: Story = {
  args: {
    lat: 48.8566,
    lng: 2.3522,
    recenterKey: 0,
    stations: sampleStations,
  },
};

export const Vide: Story = {
  args: {
    lat: 45.7667,
    lng: 4.88,
    recenterKey: 1,
    stations: [],
  },
};

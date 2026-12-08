import type { Meta, StoryObj } from "@storybook/vue3";
import StationCard from "./StationCard.vue";

const meta: Meta<typeof StationCard> = {
  title: "Stations/StationCard",
  component: StationCard,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const ChargeRapide: Story = {
  args: {
    title: "Superchargeur Paris Bercy",
    town: "Paris",
    maxPowerKW: 150,
    pointsCount: 8,
  },
};

export const borneIndisponible: Story = {
  args: {
    title: "Borne Voirie Belib'",
    town: "Paris",
    maxPowerKW: 22,
    pointsCount: 0,
  },
};

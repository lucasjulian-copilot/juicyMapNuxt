import type { Meta, StoryObj } from "@storybook/vue3";
import ChargingMap from "./ChargingMap.client.vue";

const meta: Meta<typeof ChargingMap> = {
  title: "Maps/ChargingMap",
  component: ChargingMap,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Carte: Story = {
  args: {
    lat: 20.8566,
    lng: 2.3522,
    stations: [{}],
  },
};

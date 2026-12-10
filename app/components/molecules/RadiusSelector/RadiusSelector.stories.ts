import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import MoleculesRadiusSelector from "./RadiusSelector.vue";

const meta: Meta<typeof MoleculesRadiusSelector> = {
  title: "Molecules/RadiusSelector",
  component: MoleculesRadiusSelector,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Preset10Km: Story = {
  render: () => ({
    components: { MoleculesRadiusSelector },
    setup() {
      const distance = ref(10);
      return { distance };
    },
    template: `
      <div class="max-w-xs p-4 bg-default border border-default rounded-xl">
        <MoleculesRadiusSelector v-model="distance" />
      </div>
    `,
  }),
};

export const CustomValue: Story = {
  render: () => ({
    components: { MoleculesRadiusSelector },
    setup() {
      const distance = ref(15);
      return { distance };
    },
    template: `
      <div class="max-w-xs p-4 bg-default border border-default rounded-xl">
        <MoleculesRadiusSelector v-model="distance" />
      </div>
    `,
  }),
};

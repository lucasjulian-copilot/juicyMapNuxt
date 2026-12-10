import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import MoleculesPowerSelector from "./PowerSelector.vue";

const meta: Meta<typeof MoleculesPowerSelector> = {
  title: "Molecules/PowerSelector",
  component: MoleculesPowerSelector,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Toutes: Story = {
  render: () => ({
    components: { MoleculesPowerSelector },
    setup() {
      const power = ref<number | null>(null);
      return { power };
    },
    template: `
      <div class="max-w-xs p-4 bg-default border border-default rounded-xl">
        <MoleculesPowerSelector v-model="power" />
      </div>
    `,
  }),
};

export const Fast50Kw: Story = {
  render: () => ({
    components: { MoleculesPowerSelector },
    setup() {
      const power = ref<number | null>(50);
      return { power };
    },
    template: `
      <div class="max-w-xs p-4 bg-default border border-default rounded-xl">
        <MoleculesPowerSelector v-model="power" />
      </div>
    `,
  }),
};

import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import type { ConnectorType } from "#shared/types/station";
import MoleculesConnectorGrid from "./ConnectorGrid.vue";

const meta: Meta<typeof MoleculesConnectorGrid> = {
  title: "Molecules/ConnectorGrid",
  component: MoleculesConnectorGrid,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const NoneSelected: Story = {
  render: () => ({
    components: { MoleculesConnectorGrid },
    setup() {
      const connectors = ref<ConnectorType[]>([]);
      return { connectors };
    },
    template: `
      <div class="max-w-xs p-4 bg-default border border-default rounded-xl">
        <MoleculesConnectorGrid v-model="connectors" />
      </div>
    `,
  }),
};

export const MultipleSelected: Story = {
  render: () => ({
    components: { MoleculesConnectorGrid },
    setup() {
      const connectors = ref<ConnectorType[]>(["type2", "ccs"]);
      return { connectors };
    },
    template: `
      <div class="max-w-xs p-4 bg-default border border-default rounded-xl">
        <MoleculesConnectorGrid v-model="connectors" />
      </div>
    `,
  }),
};

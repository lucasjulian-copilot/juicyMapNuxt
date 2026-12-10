import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import MoleculesOperationalToggleRow from "./OperationalToggleRow.vue";

const meta: Meta<typeof MoleculesOperationalToggleRow> = {
  title: "Molecules/OperationalToggleRow",
  component: MoleculesOperationalToggleRow,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Enabled: Story = {
  render: () => ({
    components: { MoleculesOperationalToggleRow },
    setup() {
      const operationalOnly = ref(true);
      return { operationalOnly };
    },
    template: `
      <div class="max-w-xs p-4 bg-default border border-default rounded-xl">
        <MoleculesOperationalToggleRow v-model="operationalOnly" />
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    components: { MoleculesOperationalToggleRow },
    setup() {
      const operationalOnly = ref(false);
      return { operationalOnly };
    },
    template: `
      <div class="max-w-xs p-4 bg-default border border-default rounded-xl">
        <MoleculesOperationalToggleRow v-model="operationalOnly" />
      </div>
    `,
  }),
};

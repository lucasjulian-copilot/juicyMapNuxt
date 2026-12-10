import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import AtomsSwitch from "./Switch.vue";

const meta: Meta<typeof AtomsSwitch> = {
  title: "Atoms/Switch",
  component: AtomsSwitch,
  argTypes: {
    disabled: { control: "boolean" },
    ariaLabel: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Checked: Story = {
  render: () => ({
    components: { AtomsSwitch },
    setup() {
      const value = ref(true);
      return { value };
    },
    template: `
      <AtomsSwitch v-model="value" aria-label="Opérationnelles uniquement" />
    `,
  }),
};

export const Unchecked: Story = {
  render: () => ({
    components: { AtomsSwitch },
    setup() {
      const value = ref(false);
      return { value };
    },
    template: `
      <AtomsSwitch v-model="value" aria-label="Opérationnelles uniquement" />
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    components: { AtomsSwitch },
    setup() {
      const value = ref(true);
      return { value };
    },
    template: `
      <AtomsSwitch v-model="value" disabled aria-label="Option désactivée" />
    `,
  }),
};

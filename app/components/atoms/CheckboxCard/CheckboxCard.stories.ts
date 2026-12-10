import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import AtomsCheckboxCard from "./CheckboxCard.vue";

const meta: Meta<typeof AtomsCheckboxCard> = {
  title: "Atoms/CheckboxCard",
  component: AtomsCheckboxCard,
  argTypes: {
    label: { control: "text" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {
  render: () => ({
    components: { AtomsCheckboxCard },
    setup() {
      const checked = ref(false);
      return { checked };
    },
    template: `
      <div class="max-w-[180px]">
        <AtomsCheckboxCard v-model="checked" label="Type 2" />
      </div>
    `,
  }),
};

export const Checked: Story = {
  render: () => ({
    components: { AtomsCheckboxCard },
    setup() {
      const checked = ref(true);
      return { checked };
    },
    template: `
      <div class="max-w-[180px]">
        <AtomsCheckboxCard v-model="checked" label="Combo CCS" />
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    components: { AtomsCheckboxCard },
    setup() {
      const checked = ref(false);
      return { checked };
    },
    template: `
      <div class="max-w-[180px]">
        <AtomsCheckboxCard v-model="checked" label="CHAdeMO" disabled />
      </div>
    `,
  }),
};

export const AllConnectors: Story = {
  render: () => ({
    components: { AtomsCheckboxCard },
    setup() {
      const type2 = ref(false);
      const ccs = ref(true);
      const chademo = ref(false);
      const domestic = ref(false);
      return { type2, ccs, chademo, domestic };
    },
    template: `
      <div class="grid grid-cols-2 gap-2.5 max-w-xs">
        <AtomsCheckboxCard v-model="type2" label="Type 2" value="type2" />
        <AtomsCheckboxCard v-model="ccs" label="Combo CCS" value="ccs" />
        <AtomsCheckboxCard v-model="chademo" label="CHAdeMO" value="chademo" />
        <AtomsCheckboxCard v-model="domestic" label="Domestique" value="domestic" />
      </div>
    `,
  }),
};

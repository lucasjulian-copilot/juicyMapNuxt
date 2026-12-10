import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import AtomsChip from "./Chip.vue";

const meta: Meta<typeof AtomsChip> = {
  title: "Atoms/Chip",
  component: AtomsChip,
  argTypes: {
    label: { control: "text" },
    active: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "20 km",
    active: false,
    disabled: false,
  },
};

export const Active: Story = {
  args: {
    label: "10 km",
    active: true,
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    label: "50 km",
    active: false,
    disabled: true,
  },
};

export const RadiusGroup: Story = {
  render: () => ({
    components: { AtomsChip },
    setup() {
      const selected = ref(10);
      const options = [5, 10, 20, 50];
      return { selected, options };
    },
    template: `
      <div class="grid grid-cols-4 gap-2 max-w-xs">
        <AtomsChip
          v-for="km in options"
          :key="km"
          :label="km + ' km'"
          :active="selected === km"
          @click="selected = km"
        />
      </div>
    `,
  }),
};

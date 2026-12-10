import type { Meta, StoryObj } from "@storybook/vue3";
import AtomsStatusDot from "./StatusDot.vue";

const meta: Meta<typeof AtomsStatusDot> = {
  title: "Atoms/StatusDot",
  component: AtomsStatusDot,
  argTypes: {
    status: {
      control: "select",
      options: ["success", "warning", "error", "neutral"],
    },
    size: {
      control: "select",
      options: ["sm", "md"],
    },
    pulse: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    status: "success",
    size: "md",
    pulse: false,
  },
};

export const Warning: Story = {
  args: {
    status: "warning",
    size: "md",
  },
};

export const Error: Story = {
  args: {
    status: "error",
    size: "md",
  },
};

export const Neutral: Story = {
  args: {
    status: "neutral",
    size: "md",
  },
};

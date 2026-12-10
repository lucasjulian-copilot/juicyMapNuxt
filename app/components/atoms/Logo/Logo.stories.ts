import type { Meta, StoryObj } from "@storybook/vue3";
import Logo from "./Logo.vue";

const meta: Meta<typeof Logo> = {
  title: "Atoms/Logo",
  component: Logo,
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    to: { control: "text" },
    label: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: "md",
    to: "/",
    label: "JuicyMap — Accueil",
  },
};

export const Sizes: Story = {
  render: () => ({
    components: { Logo },
    template: `
      <div class="flex items-center gap-4">
        <Logo size="sm" :to="null" />
        <Logo size="md" :to="null" />
        <Logo size="lg" :to="null" />
      </div>
    `,
  }),
};

export const NonClickable: Story = {
  args: {
    size: "md",
    to: null,
    label: "Logo JuicyMap",
  },
};

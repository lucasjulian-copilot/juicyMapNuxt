import type { Meta, StoryObj } from "@storybook/vue3";
import Navbar from "./Navbar.vue";

const meta: Meta<typeof Navbar> = {
  title: "Navigation/Navbar",
  component: Navbar,
  decorators: [
    () => ({
      template: `
        <div class="bg-zinc-200 p-6 min-h-[140px]">
          <story />
        </div>
      `,
    }),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    leftItems: [
      { label: "Carte", to: "/" },
      { label: "Bornes", to: "/stations" },
    ],
    rightItems: [
      { label: "À propos", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
};

export const SingleItems: Story = {
  args: {
    leftItems: [{ label: "Explorer", to: "/" }],
    rightItems: [{ label: "Contact", to: "/contact" }],
  },
};

import type { Meta, StoryObj } from "@storybook/vue3";
import SidebarNavItem from "./SidebarNavItem.vue";

const meta: Meta<typeof SidebarNavItem> = {
  title: "Atoms/SidebarNavItem",
  component: SidebarNavItem,
  argTypes: {
    icon: { control: "text" },
    label: { control: "text" },
    active: { control: "boolean" },
    disabled: { control: "boolean" },
    badgeText: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Active: Story = {
  args: {
    icon: "i-lucide-sliders-horizontal",
    label: "Filtres",
    active: true,
    disabled: false,
  },
};

export const Inactive: Story = {
  args: {
    icon: "i-lucide-sliders-horizontal",
    label: "Filtres",
    active: false,
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    icon: "i-lucide-bookmark",
    label: "Favoris",
    active: false,
    disabled: true,
    badgeText: "À venir",
  },
};

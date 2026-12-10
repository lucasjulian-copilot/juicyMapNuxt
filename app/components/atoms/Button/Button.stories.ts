import type { Meta, StoryObj } from "@storybook/vue3";
import AtomsButton from "./Button.vue";

const meta: Meta<typeof AtomsButton> = {
  title: "Atoms/Button",
  component: AtomsButton,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    block: { control: "boolean" },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const LocateMeCTA: Story = {
  args: {
    label: "Autour de moi →",
    variant: "primary",
    size: "lg",
    block: true,
    icon: "i-lucide-locate-fixed",
  },
  render: (args) => ({
    components: { AtomsButton },
    setup: () => ({ args }),
    template: `
      <div class="max-w-xs">
        <AtomsButton v-bind="args" />
      </div>
    `,
  }),
};

export const Loading: Story = {
  args: {
    label: "Localisation en cours...",
    variant: "primary",
    size: "lg",
    block: true,
    loading: true,
    icon: "i-lucide-locate-fixed",
  },
  render: (args) => ({
    components: { AtomsButton },
    setup: () => ({ args }),
    template: `
      <div class="max-w-xs">
        <AtomsButton v-bind="args" />
      </div>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    label: "Autour de moi →",
    variant: "primary",
    size: "lg",
    block: true,
    disabled: true,
    icon: "i-lucide-locate-fixed",
  },
  render: (args) => ({
    components: { AtomsButton },
    setup: () => ({ args }),
    template: `
      <div class="max-w-xs">
        <AtomsButton v-bind="args" />
      </div>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { AtomsButton },
    template: `
      <div class="flex flex-wrap items-center gap-3">
        <AtomsButton variant="primary" label="Primaire" icon="i-lucide-locate-fixed" />
        <AtomsButton variant="secondary" label="Secondaire" />
        <AtomsButton variant="ghost" label="Fantôme" />
      </div>
    `,
  }),
};

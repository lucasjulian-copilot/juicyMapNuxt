import type { Meta, StoryObj } from "@storybook/vue3";
import UButton from "@nuxt/ui/components/Button.vue";

const meta: Meta<typeof UButton> = {
  title: "Design System/Button",
  component: UButton,
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "secondary", "success", "info", "warning", "error", "neutral"],
    },
    variant: {
      control: "select",
      options: ["solid", "outline", "soft", "subtle", "ghost", "link"],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    label: "Autour de moi →",
    color: "primary",
    variant: "solid",
    size: "lg",
    icon: "i-lucide-locate-fixed",
  },
};

export const Variants: Story = {
  render: () => ({
    components: { UButton },
    template: `
      <div class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-3">
          <UButton color="primary" variant="solid" label="Solid (#09090B sur #F5C518)" />
          <UButton color="primary" variant="outline" label="Outline" />
          <UButton color="primary" variant="soft" label="Soft" />
          <UButton color="primary" variant="subtle" label="Subtle" />
          <UButton color="primary" variant="ghost" label="Ghost" />
          <UButton color="primary" variant="link" label="Link" />
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <UButton color="neutral" variant="solid" label="Neutral Solid (#FFFFFF sur #09090B)" />
          <UButton color="neutral" variant="outline" label="Neutral Outline" />
        </div>
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { UButton },
    template: `
      <div class="flex flex-wrap items-center gap-3">
        <UButton color="primary" size="xs" label="XS" />
        <UButton color="primary" size="sm" label="SM" />
        <UButton color="primary" size="md" label="MD" />
        <UButton color="primary" size="lg" label="LG" />
        <UButton color="primary" size="xl" label="XL" />
      </div>
    `,
  }),
};

export const States: Story = {
  render: () => ({
    components: { UButton },
    template: `
      <div class="flex flex-wrap items-center gap-3">
        <UButton color="primary" icon="i-lucide-zap" label="Avec icône" />
        <UButton color="primary" loading label="Chargement..." />
        <UButton color="primary" disabled label="Désactivé" />
      </div>
    `,
  }),
};

import type { Meta, StoryObj } from "@storybook/vue3";
import UBadge from "@nuxt/ui/components/Badge.vue";

const meta: Meta<typeof UBadge> = {
  title: "Design System/Badge",
  component: UBadge,
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "secondary", "success", "info", "warning", "error", "neutral"],
    },
    variant: {
      control: "select",
      options: ["solid", "outline", "soft", "subtle"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const PowerExamples: Story = {
  render: () => ({
    components: { UBadge },
    template: `
      <div class="flex flex-wrap items-center gap-3">
        <UBadge color="primary" variant="solid">150 kW · Rapide</UBadge>
        <UBadge color="primary" variant="soft">50 kW · Accélérée</UBadge>
        <UBadge color="primary" variant="outline">22 kW · Normale</UBadge>
        <UBadge color="success" variant="subtle">Opérationnelle</UBadge>
        <UBadge color="neutral" variant="solid">Neutre Solid</UBadge>
        <UBadge color="neutral" variant="outline">Neutre Outline</UBadge>
        <UBadge color="error" variant="subtle">Hors service</UBadge>
      </div>
    `,
  }),
};

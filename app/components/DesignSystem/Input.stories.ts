import type { Meta, StoryObj } from "@storybook/vue3";
import UInput from "@nuxt/ui/components/Input.vue";

const meta: Meta<typeof UInput> = {
  title: "Design System/Input",
  component: UInput,
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "neutral", "error"],
    },
    variant: {
      control: "select",
      options: ["outline", "soft", "subtle", "ghost", "none"],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Rechercher une ville ou une adresse...",
    icon: "i-lucide-search",
    color: "primary",
    size: "md",
  },
};

export const States: Story = {
  render: () => ({
    components: { UInput },
    template: `
      <div class="flex flex-col gap-4 max-w-sm">
        <UInput icon="i-lucide-map-pin" placeholder="Paris, Lyon, Marseille..." color="primary" />
        <UInput placeholder="Champ en erreur" color="error" highlight />
        <UInput placeholder="Champ désactivé" disabled />
      </div>
    `,
  }),
};

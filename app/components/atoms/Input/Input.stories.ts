import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import AtomsInput from "./Input.vue";

const meta: Meta<typeof AtomsInput> = {
  title: "Atoms/Input",
  component: AtomsInput,
  argTypes: {
    placeholder: { control: "text" },
    icon: { control: "text" },
    disabled: { control: "boolean" },
    clearable: { control: "boolean" },
    ariaLabel: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Rechercher une ville, adresse...",
    icon: "i-lucide-search",
    clearable: true,
    ariaLabel: "Rechercher une ville ou une adresse",
  },
  render: (args) => ({
    components: { AtomsInput },
    setup() {
      const query = ref("");
      return { args, query };
    },
    template: `
      <div class="max-w-xs">
        <AtomsInput v-model="query" v-bind="args" />
      </div>
    `,
  }),
};

export const Filled: Story = {
  render: () => ({
    components: { AtomsInput },
    setup() {
      const query = ref("Lyon, 69000");
      return { query };
    },
    template: `
      <div class="max-w-xs">
        <AtomsInput
          v-model="query"
          placeholder="Rechercher une ville, adresse..."
          clearable
          aria-label="Rechercher une ville ou une adresse"
        />
      </div>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    placeholder: "Recherche indisponible",
    disabled: true,
    ariaLabel: "Champ désactivé",
  },
  render: (args) => ({
    components: { AtomsInput },
    setup: () => ({ args }),
    template: `
      <div class="max-w-xs">
        <AtomsInput v-bind="args" />
      </div>
    `,
  }),
};

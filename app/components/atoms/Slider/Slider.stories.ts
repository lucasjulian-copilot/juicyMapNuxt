import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import AtomsSlider from "./Slider.vue";

const meta: Meta<typeof AtomsSlider> = {
  title: "Atoms/Slider",
  component: AtomsSlider,
  argTypes: {
    min: { control: "number" },
    max: { control: "number" },
    step: { control: "number" },
    disabled: { control: "boolean" },
    ariaLabel: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => ({
    components: { AtomsSlider },
    setup() {
      const distance = ref(10);
      return { distance };
    },
    template: `
      <div class="max-w-xs py-3">
        <AtomsSlider v-model="distance" :min="1" :max="50" aria-label="Rayon de recherche" />
      </div>
    `,
  }),
};

export const Min: Story = {
  render: () => ({
    components: { AtomsSlider },
    setup() {
      const distance = ref(1);
      return { distance };
    },
    template: `
      <div class="max-w-xs py-3">
        <AtomsSlider v-model="distance" :min="1" :max="50" aria-label="Rayon minimal" />
      </div>
    `,
  }),
};

export const Max: Story = {
  render: () => ({
    components: { AtomsSlider },
    setup() {
      const distance = ref(50);
      return { distance };
    },
    template: `
      <div class="max-w-xs py-3">
        <AtomsSlider v-model="distance" :min="1" :max="50" aria-label="Rayon maximal" />
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    components: { AtomsSlider },
    setup() {
      const distance = ref(20);
      return { distance };
    },
    template: `
      <div class="max-w-xs py-3">
        <AtomsSlider v-model="distance" :min="1" :max="50" disabled aria-label="Curseur désactivé" />
      </div>
    `,
  }),
};

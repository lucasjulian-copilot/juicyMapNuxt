import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import OrganismsVerticalSidebar from "./VerticalSidebar.vue";

const meta: Meta<typeof OrganismsVerticalSidebar> = {
  title: "Organisms/VerticalSidebar",
  component: OrganismsVerticalSidebar,
  argTypes: {
    filtersOpen: { control: "boolean" },
  },
  decorators: [
    () => ({
      template: `
        <div class="relative min-h-[420px] bg-zinc-200">
          <story />
        </div>
      `,
    }),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const FiltersOpen: Story = {
  render: () => ({
    components: { OrganismsVerticalSidebar },
    setup() {
      const filtersOpen = ref(true);
      return { filtersOpen };
    },
    template: `
      <OrganismsVerticalSidebar
        :filters-open="filtersOpen"
        @toggle-filters="filtersOpen = !filtersOpen"
      />
    `,
  }),
};

export const FiltersClosed: Story = {
  render: () => ({
    components: { OrganismsVerticalSidebar },
    setup() {
      const filtersOpen = ref(false);
      return { filtersOpen };
    },
    template: `
      <OrganismsVerticalSidebar
        :filters-open="filtersOpen"
        @toggle-filters="filtersOpen = !filtersOpen"
      />
    `,
  }),
};

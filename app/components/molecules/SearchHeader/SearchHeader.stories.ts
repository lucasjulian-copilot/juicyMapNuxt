import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import MoleculesSearchHeader, { type GeocodeSuggestion } from "./SearchHeader.vue";

const meta: Meta<typeof MoleculesSearchHeader> = {
  title: "Molecules/SearchHeader",
  component: MoleculesSearchHeader,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => ({
    components: { MoleculesSearchHeader },
    setup() {
      const query = ref("");
      return { query };
    },
    template: `
      <div class="max-w-xs p-4 bg-default border border-default rounded-xl">
        <MoleculesSearchHeader v-model:query="query" />
      </div>
    `,
  }),
};

export const WithQueryAndSuggestions: Story = {
  render: () => ({
    components: { MoleculesSearchHeader },
    setup() {
      const query = ref("Villeurbanne");
      const suggestions = ref<GeocodeSuggestion[]>([
        {
          label: "Villeurbanne, 69100",
          city: "Villeurbanne",
          postcode: "69100",
          lat: 45.7667,
          lng: 4.88,
        },
        {
          label: "Cours Émile Zola, Villeurbanne",
          city: "Villeurbanne",
          postcode: "69100",
          lat: 45.7701,
          lng: 4.8725,
        },
      ]);
      function onSelect(item: GeocodeSuggestion) {
        query.value = item.label;
        suggestions.value = [];
      }
      return { query, suggestions, onSelect };
    },
    template: `
      <div class="max-w-xs p-4 pb-36 bg-default border border-default rounded-xl">
        <MoleculesSearchHeader
          v-model:query="query"
          :suggestions="suggestions"
          @select-suggestion="onSelect"
        />
      </div>
    `,
  }),
};

import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import type { StationFilters } from "#shared/types/station";
import OrganismsStationFiltersPanel from "./StationFiltersPanel.vue";

const defaultFilters = (): StationFilters => ({
  searchQuery: "",
  lat: 48.8566,
  lng: 2.3522,
  distanceKm: 10,
  minPowerKw: null,
  connectors: [],
  operationalOnly: true,
});

const meta: Meta<typeof OrganismsStationFiltersPanel> = {
  title: "Organisms/StationFiltersPanel",
  component: OrganismsStationFiltersPanel,
  decorators: [
    () => ({
      template: `
        <div class="p-6 bg-zinc-200 min-h-[700px] flex items-start justify-start">
          <story />
        </div>
      `,
    }),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultExpanded: Story = {
  render: () => ({
    components: { OrganismsStationFiltersPanel },
    setup() {
      const filters = ref<StationFilters>(defaultFilters());
      return { filters };
    },
    template: `
      <OrganismsStationFiltersPanel v-model="filters" :default-expanded="true" />
    `,
  }),
};

export const Collapsed: Story = {
  render: () => ({
    components: { OrganismsStationFiltersPanel },
    setup() {
      const filters = ref<StationFilters>(defaultFilters());
      return { filters };
    },
    template: `
      <OrganismsStationFiltersPanel v-model="filters" :default-expanded="false" />
    `,
  }),
};

export const LocatingLoading: Story = {
  render: () => ({
    components: { OrganismsStationFiltersPanel },
    setup() {
      const filters = ref<StationFilters>(defaultFilters());
      return { filters };
    },
    template: `
      <OrganismsStationFiltersPanel
        v-model="filters"
        :default-expanded="true"
        :locating="true"
      />
    `,
  }),
};

export const WithLocationError: Story = {
  render: () => ({
    components: { OrganismsStationFiltersPanel },
    setup() {
      const filters = ref<StationFilters>(defaultFilters());
      return { filters };
    },
    template: `
      <OrganismsStationFiltersPanel
        v-model="filters"
        :default-expanded="true"
        location-error="Impossible d'accéder à votre position. Vérifiez les autorisations du navigateur."
      />
    `,
  }),
};

import type { Preview } from "@storybook/vue3";
import UApp from "@nuxt/ui/components/App.vue";

const preview: Preview = {
  decorators: [
    (story) => ({
      components: { story, UApp },
      template: "<UApp><story /></UApp>",
    }),
  ],
};

export default preview;

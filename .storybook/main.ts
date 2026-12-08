import type { StorybookConfig } from "@storybook-vue/nuxt";

const config: StorybookConfig = {
  stories: ["../app/components/**/*.stories.@(js|ts)"],
  framework: {
    name: "@storybook-vue/nuxt",
    options: {},
  },
};

export default config;

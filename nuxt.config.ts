// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  runtimeConfig: {
    openChargeMapApiKey: "",
  },
  modules: ["@nuxt/ui", "@nuxtjs/storybook", "@nuxt/image"],
  css: ["~/assets/css/main.css"],
  ui: {
    colorMode: false,
    theme: {
      colors: [
        "primary",
        "secondary",
        "success",
        "info",
        "warning",
        "error",
        "juicy",
      ],
    },
  },
  vite: {
    optimizeDeps: {
      include: ["leaflet"],
    },
  },
});

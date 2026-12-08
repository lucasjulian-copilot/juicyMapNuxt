import type { Meta, StoryObj } from "@storybook/vue3";
import Typography from "../Typography/Typography.vue";

const meta: Meta<typeof Typography> = {
  title: "Design System/Typography",
  component: Typography,
  argTypes: {
    as: {
      control: "select",
      options: ["h1", "h2", "h3", "h4", "h5", "h6", "p", "span", "div"],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl"],
    },
    weight: {
      control: "select",
      options: [
        "thin",
        "extralight",
        "light",
        "normal",
        "medium",
        "semibold",
        "bold",
        "extrabold",
        "black",
        100,
        200,
        300,
        400,
        500,
        600,
        700,
        800,
        900,
      ],
    },
    italic: { control: "boolean" },
    tracking: {
      control: "select",
      options: ["tighter", "tight", "normal", "wide", "wider", "widest"],
    },
    leading: {
      control: "select",
      options: ["none", "tight", "snug", "normal", "relaxed", "loose"],
    },
    color: {
      control: "select",
      options: ["default", "highlighted", "muted", "primary", "success", "error"],
    },
    align: {
      control: "select",
      options: ["left", "center", "right"],
    },
    truncate: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    as: "p",
    size: "2xl",
    weight: "semibold",
    italic: false,
    tracking: "normal",
    leading: "normal",
    color: "default",
    align: "left",
    truncate: false,
  },
  render: (args) => ({
    components: { Typography },
    setup: () => ({ args }),
    template: `
      <Typography v-bind="args">
        Trouver une borne de recharge rapide autour de moi
      </Typography>
    `,
  }),
};

export const AllWeights: Story = {
  render: () => ({
    components: { Typography },
    setup: () => ({
      weights: [
        { label: "100 · Thin", value: 100 },
        { label: "200 · ExtraLight", value: 200 },
        { label: "300 · Light", value: 300 },
        { label: "400 · Regular", value: 400 },
        { label: "500 · Medium", value: 500 },
        { label: "600 · SemiBold", value: 600 },
        { label: "700 · Bold", value: 700 },
        { label: "800 · ExtraBold", value: 800 },
        { label: "900 · Black", value: 900 },
      ],
    }),
    template: `
      <div class="space-y-3 max-w-2xl">
        <div v-for="w in weights" :key="w.value" class="flex items-baseline gap-6">
          <span class="w-36 text-xs font-mono text-muted shrink-0">{{ w.label }}</span>
          <Typography size="xl" :weight="w.value">Geist Sans — JuicyMap</Typography>
          <Typography size="xl" :weight="w.value" italic color="muted">Italic</Typography>
        </div>
      </div>
    `,
  }),
};

export const Scale: Story = {
  render: () => ({
    components: { Typography },
    template: `
      <div class="space-y-6 max-w-xl">
        <div>
          <span class="text-xs font-mono text-muted">H1 · 3xl · bold</span>
          <Typography as="h1" size="3xl" weight="bold" tracking="tight">Trouver une station</Typography>
        </div>
        <div>
          <span class="text-xs font-mono text-muted">H2 · 2xl · semibold</span>
          <Typography as="h2" size="2xl" weight="semibold">Bornes disponibles à proximité</Typography>
        </div>
        <div>
          <span class="text-xs font-mono text-muted">H3 · lg · semibold</span>
          <Typography as="h3" size="lg" weight="semibold">Superchargeur Paris Bercy</Typography>
        </div>
        <div>
          <span class="text-xs font-mono text-muted">Body · base · normal</span>
          <Typography as="p" size="base" weight="normal">
            Visualisez les points de charge rapides et standards sur la carte interactive en temps réel.
          </Typography>
        </div>
        <div>
          <span class="text-xs font-mono text-muted">Caption · sm · muted</span>
          <Typography as="p" size="sm" color="muted">Lat : 48.8566 · Lng : 2.3522 · Rayon 10 km</Typography>
        </div>
      </div>
    `,
  }),
};

import type { Meta, StoryObj } from "@storybook/vue3";

const meta: Meta = {
  title: "Design System/Colors",
};

export default meta;
type Story = StoryObj<typeof meta>;

const juicyShades = [
  { shade: "50", hex: "#FEFCE8", darkText: true },
  { shade: "100", hex: "#FEF9C3", darkText: true },
  { shade: "200", hex: "#FEF08A", darkText: true },
  { shade: "300", hex: "#FDE047", darkText: true },
  { shade: "400", hex: "#FACC15", darkText: true },
  { shade: "500", hex: "#F5C518", darkText: true },
  { shade: "600", hex: "#CA9A04", darkText: true },
  { shade: "700", hex: "#A17407", darkText: false },
  { shade: "800", hex: "#855B0E", darkText: false },
  { shade: "900", hex: "#714B12", darkText: false },
  { shade: "950", hex: "#422806", darkText: false },
];

const zincShades = [
  { shade: "50", hex: "#FAFAFA", darkText: true },
  { shade: "100", hex: "#F4F4F5", darkText: true },
  { shade: "200", hex: "#E4E4E7", darkText: true },
  { shade: "300", hex: "#D4D4D8", darkText: true },
  { shade: "400", hex: "#A1A1AA", darkText: true },
  { shade: "500", hex: "#71717A", darkText: false },
  { shade: "600", hex: "#52525B", darkText: false },
  { shade: "700", hex: "#3F3F46", darkText: false },
  { shade: "800", hex: "#27272A", darkText: false },
  { shade: "900", hex: "#18181B", darkText: false },
  { shade: "950", hex: "#09090B", darkText: false },
];

const statusTokens = [
  { name: "Success (Opérationnelle)", token: "--color-status-success", hex: "#22C55E", textHex: "#09090B" },
  { name: "Primary (Juicy 500)", token: "--ui-primary", hex: "#F5C518", textHex: "#09090B" },
  { name: "Surface (Fond)", token: "--ui-bg", hex: "#FFFFFF", textHex: "#09090B" },
  { name: "Surface Muted", token: "--ui-bg-muted", hex: "#FAFAFA", textHex: "#09090B" },
];

export const Juicy: Story = {
  render: () => ({
    setup: () => ({ juicyShades, zincShades, statusTokens }),
    template: `
      <div class="grid gap-6 md:grid-cols-2 max-w-4xl">
        <div class="rounded-xl overflow-hidden border border-default shadow-sm">
          <div class="p-4 bg-juicy-50 border-b border-default">
            <h2 class="text-lg font-bold text-zinc-950">Juicy (Primary)</h2>
            <p class="text-xs font-mono text-zinc-700">--color-juicy-50 → 950 (500 = #F5C518)</p>
          </div>
          <div
            v-for="item in juicyShades"
            :key="item.shade"
            class="flex items-center justify-between px-4 py-2.5 text-sm font-mono"
            :style="{ backgroundColor: item.hex, color: item.darkText ? '#09090B' : '#FFFFFF' }"
          >
            <span>
              {{ item.shade }}
              <span v-if="item.shade === '500'" class="ml-2 text-xs font-sans font-semibold">• primary</span>
            </span>
            <span>{{ item.hex }}</span>
          </div>
        </div>

        <div class="flex flex-col gap-6">
          <div class="rounded-xl overflow-hidden border border-default shadow-sm">
            <div class="p-4 bg-muted border-b border-default">
              <h2 class="text-lg font-bold text-highlighted">Zinc (Neutral)</h2>
              <p class="text-xs font-mono text-muted">ui.colors.neutral = "zinc"</p>
            </div>
            <div
              v-for="item in zincShades"
              :key="item.shade"
              class="flex items-center justify-between px-4 py-2 text-sm font-mono"
              :style="{ backgroundColor: item.hex, color: item.darkText ? '#09090B' : '#FFFFFF' }"
            >
              <span>{{ item.shade }}</span>
              <span>{{ item.hex }}</span>
            </div>
          </div>

          <div class="rounded-xl overflow-hidden border border-default shadow-sm">
            <div class="p-4 bg-muted border-b border-default">
              <h2 class="text-lg font-bold text-highlighted">Statuts & Surfaces</h2>
              <p class="text-xs font-mono text-muted">Tokens sémantiques JuicyMap</p>
            </div>
            <div
              v-for="item in statusTokens"
              :key="item.name"
              class="flex items-center justify-between px-4 py-2.5 text-xs font-mono border-t border-default first:border-t-0"
              :style="{ backgroundColor: item.hex, color: item.textHex }"
            >
              <span class="font-sans font-semibold">{{ item.name }}</span>
              <span>{{ item.hex }}</span>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

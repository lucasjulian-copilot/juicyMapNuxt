import type { Meta, StoryObj } from "@storybook/vue3";

const meta: Meta = {
  title: "Design System/Colors",
};

export default meta;
type Story = StoryObj<typeof meta>;

const juicyShades = [
  { shade: "50", hex: "#FFFBE6", darkText: true },
  { shade: "100", hex: "#FFF3C4", darkText: true },
  { shade: "200", hex: "#FFE082", darkText: true },
  { shade: "300", hex: "#FFD24C", darkText: true },
  { shade: "400", hex: "#FFC107", darkText: true },
  { shade: "500", hex: "#F5B000", darkText: false },
  { shade: "600", hex: "#D99B00", darkText: false },
  { shade: "700", hex: "#B88600", darkText: false },
  { shade: "800", hex: "#8F6800", darkText: false },
  { shade: "900", hex: "#664A00", darkText: false },
  { shade: "950", hex: "#362600", darkText: false },
];

export const Juicy: Story = {
  render: () => ({
    setup: () => ({ juicyShades }),
    template: `
      <div class="max-w-md rounded-xl overflow-hidden border border-default shadow-sm">
        <div class="p-4 bg-juicy-50 border-b border-default">
          <h2 class="text-lg font-bold text-juicy-950">Juicy</h2>
          <p class="text-xs font-mono text-juicy-800">--color-juicy-50 → 950</p>
        </div>
        <div
          v-for="item in juicyShades"
          :key="item.shade"
          class="flex items-center justify-between px-4 py-2.5 text-sm font-mono"
          :style="{ backgroundColor: item.hex, color: item.darkText ? '#362600' : '#FFFFFF' }"
        >
          <span>{{ item.shade }}<span v-if="item.shade === '500'" class="ml-2 text-xs font-sans font-semibold">• primary</span></span>
          <span>{{ item.hex }}</span>
        </div>
      </div>
    `,
  }),
};

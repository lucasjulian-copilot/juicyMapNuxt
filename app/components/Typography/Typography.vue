<script setup lang="ts">
import { computed } from "vue";

export type TypographyTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
export type TypographySize = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl";
export type TypographyWeight =
  | "thin"
  | "extralight"
  | "light"
  | "normal"
  | "medium"
  | "semibold"
  | "bold"
  | "extrabold"
  | "black"
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900;
export type TypographyTracking = "tighter" | "tight" | "normal" | "wide" | "wider" | "widest";
export type TypographyLeading = "none" | "tight" | "snug" | "normal" | "relaxed" | "loose";
export type TypographyColor = "default" | "highlighted" | "muted" | "primary" | "success" | "error";
export type TypographyAlign = "left" | "center" | "right";

interface Props {
  as?: TypographyTag;
  size?: TypographySize;
  weight?: TypographyWeight;
  italic?: boolean;
  tracking?: TypographyTracking;
  leading?: TypographyLeading;
  color?: TypographyColor;
  align?: TypographyAlign;
  truncate?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  as: "p",
  size: "base",
  weight: "normal",
  italic: false,
  tracking: "normal",
  leading: "normal",
  color: "default",
  align: "left",
  truncate: false,
});

const sizeClasses: Record<TypographySize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
  "5xl": "text-5xl",
};

const weightClasses: Record<TypographyWeight, string> = {
  thin: "font-thin",
  100: "font-thin",
  extralight: "font-extralight",
  200: "font-extralight",
  light: "font-light",
  300: "font-light",
  normal: "font-normal",
  400: "font-normal",
  medium: "font-medium",
  500: "font-medium",
  semibold: "font-semibold",
  600: "font-semibold",
  bold: "font-bold",
  700: "font-bold",
  extrabold: "font-extrabold",
  800: "font-extrabold",
  black: "font-black",
  900: "font-black",
};

const trackingClasses: Record<TypographyTracking, string> = {
  tighter: "tracking-tighter",
  tight: "tracking-tight",
  normal: "tracking-normal",
  wide: "tracking-wide",
  wider: "tracking-wider",
  widest: "tracking-widest",
};

const leadingClasses: Record<TypographyLeading, string> = {
  none: "leading-none",
  tight: "leading-tight",
  snug: "leading-snug",
  normal: "leading-normal",
  relaxed: "leading-relaxed",
  loose: "leading-loose",
};

const colorClasses: Record<TypographyColor, string> = {
  default: "text-default",
  highlighted: "text-highlighted",
  muted: "text-muted",
  primary: "text-primary",
  success: "text-success",
  error: "text-error",
};

const alignClasses: Record<TypographyAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const classes = computed(() => [
  "font-sans",
  sizeClasses[props.size],
  weightClasses[props.weight],
  props.italic ? "italic" : "not-italic",
  trackingClasses[props.tracking],
  leadingClasses[props.leading],
  colorClasses[props.color],
  alignClasses[props.align],
  props.truncate ? "truncate" : "",
]);
</script>

<template>
  <component :is="as" :class="classes">
    <slot />
  </component>
</template>

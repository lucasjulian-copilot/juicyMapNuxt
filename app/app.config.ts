export default defineAppConfig({
  ui: {
    colors: {
      primary: "juicy",
      neutral: "zinc",
    },
    button: {
      compoundVariants: [
        {
          color: "primary",
          variant: "solid",
          class:
            "text-zinc-950 bg-primary hover:bg-juicy-400 active:bg-juicy-600 disabled:bg-primary aria-disabled:bg-primary outline-primary/25 focus-visible:outline-3 focus-visible:outline-zinc-950",
        },
        {
          color: "primary",
          variant: "outline",
          class:
            "ring ring-inset ring-juicy-600/50 text-juicy-800 hover:bg-primary/10 active:bg-primary/15 disabled:bg-transparent aria-disabled:bg-transparent outline-primary/25 focus-visible:outline-3 focus-visible:ring-juicy-700",
        },
        {
          color: "primary",
          variant: "soft",
          class:
            "text-zinc-950 bg-juicy-100 hover:bg-juicy-200 active:bg-juicy-200 disabled:bg-juicy-100 aria-disabled:bg-juicy-100 outline-primary/25 focus-visible:outline-3",
        },
        {
          color: "primary",
          variant: "subtle",
          class:
            "text-zinc-950 ring ring-inset ring-juicy-400 bg-juicy-50 hover:bg-juicy-100 active:bg-juicy-100 disabled:bg-juicy-50 aria-disabled:bg-juicy-50 outline-primary/25 focus-visible:outline-3 focus-visible:ring-juicy-700",
        },
        {
          color: "primary",
          variant: "ghost",
          class:
            "text-juicy-800 hover:bg-juicy-100 active:bg-juicy-100 disabled:bg-transparent aria-disabled:bg-transparent outline-primary/25 focus-visible:outline-3",
        },
        {
          color: "primary",
          variant: "link",
          class:
            "text-juicy-800 hover:text-juicy-950 active:text-juicy-950 disabled:text-juicy-800 aria-disabled:text-juicy-800 outline-primary/25 focus-visible:outline-3",
        },
      ],
    },
    badge: {
      compoundVariants: [
        {
          color: "primary",
          variant: "solid",
          class: "bg-primary text-zinc-950",
        },
        {
          color: "primary",
          variant: "outline",
          class: "text-juicy-800 ring ring-inset ring-juicy-600/50",
        },
        {
          color: "primary",
          variant: "soft",
          class: "bg-juicy-100 text-zinc-950",
        },
        {
          color: "primary",
          variant: "subtle",
          class: "bg-juicy-100 text-zinc-950 ring ring-inset ring-juicy-400",
        },
      ],
    },
    checkbox: {
      compoundVariants: [
        {
          color: "primary",
          class: {
            indicator: "bg-primary text-zinc-950",
          },
        },
        {
          color: "primary",
          variant: "card",
          class: {
            root: "has-data-[state=checked]:border-primary has-data-[state=checked]:bg-juicy-50/70",
          },
        },
      ],
    },
    switch: {
      compoundVariants: [
        {
          color: "primary",
          class: {
            base: "data-[state=checked]:bg-primary focus-visible:outline-zinc-950",
            thumb: "data-[state=checked]:bg-zinc-950",
            icon: "group-data-[state=checked]:text-primary",
          },
        },
      ],
    },
  },
});

import type { BlueprintDocument } from "@blueprint-ai/schema";

export const exampleBlueprint: BlueprintDocument = {
  version: "0.1",

  page: {
    title: "Blueprint AI",
    description: "AI-powered interface reconstruction",
    viewport: {
      width: 1440,
      height: 900,
    },
  },

  theme: {
    colors: {
      primary: "#000000",
      secondary: "#666666",
      background: "#ffffff",
      surface: "#f5f5f5",
      text: "#111111",
      muted: "#737373",
      border: "#e5e5e5",
      accent: "#2563eb",
    },

    typography: {
      fontFamily: "Inter",
      headingWeight: 700,
      bodyWeight: 400,
      bodySize: "16px",
      lineHeight: "1.5",
    },

    spacing: {
      xs: "4px",
      sm: "8px",
      md: "16px",
      lg: "24px",
      xl: "32px",
      "2xl": "48px",
    },

    radius: {
      sm: "4px",
      md: "8px",
      lg: "16px",
      full: "9999px",
    },

    shadows: {
      sm: "0 1px 2px rgba(0,0,0,0.05)",
      md: "0 4px 6px rgba(0,0,0,0.1)",
      lg: "0 10px 25px rgba(0,0,0,0.1)",
    },
  },

  assets: [],

  root: {
    id: "page-root",
    type: "page",

    children: [
      {
        id: "hero",
        type: "hero",
        props: {
          eyebrow: "Blueprint AI",
          heading: "Turn interfaces into software.",
          description:
            "A generated interface rendered directly from a Blueprint document.",
        },

        children: [
          {
            id: "hero-button",
            type: "button",
            props: {
              label: "Get Started",
              variant: "primary",
            },
          },
        ],
      },

      {
        id: "content",
        type: "section",
        props: {
          title: "Generated Interface",
          subtitle: "This UI is being rendered from structured schema data.",
        },

        children: [
          {
            id: "content-text",
            type: "text",
            props: {
              text: "Blueprint AI separates the interface description from the renderer.",
            },
          },
        ],
      },
    ],
  },
};

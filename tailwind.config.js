/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
  "extend": {
    "colors": {
      "surface-container-highest": "#f0e0d1",
      "surface": "#fff8f4",
      "secondary-fixed-dim": "#c8c6c8",
      "on-tertiary-container": "#424444",
      "surface-container": "#fbebdd",
      "surface-tint": "#855300",
      "surface-container-low": "#fff1e5",
      "surface-container-high": "#f5e6d7",
      "primary-container": "#f59e0b",
      "tertiary-fixed-dim": "#c6c6c7",
      "on-primary-fixed-variant": "#653e00",
      "tertiary-fixed": "#e2e2e2",
      "surface-bright": "#fff8f4",
      "outline-variant": "#d8c3ad",
      "secondary-fixed": "#e4e2e4",
      "surface-dim": "#e7d7c9",
      "primary-fixed-dim": "#ffb95f",
      "on-surface-variant": "#534434",
      "primary": "#855300",
      "on-secondary": "#ffffff",
      "on-error": "#ffffff",
      "secondary-container": "#e2dfe1",
      "on-tertiary": "#ffffff",
      "on-error-container": "#93000a",
      "on-tertiary-fixed-variant": "#454747",
      "inverse-primary": "#ffb95f",
      "on-secondary-container": "#636264",
      "tertiary": "#5d5f5f",
      "inverse-on-surface": "#feeedf",
      "error-container": "#ffdad6",
      "on-tertiary-fixed": "#1a1c1c",
      "secondary": "#5f5e60",
      "on-primary-container": "#613b00",
      "on-secondary-fixed-variant": "#474649",
      "surface-variant": "#f0e0d1",
      "primary-fixed": "#ffddb8",
      "on-primary-fixed": "#2a1700",
      "on-background": "#221a12",
      "tertiary-container": "#b0b1b1",
      "background": "#fff8f4",
      "outline": "#867461",
      "inverse-surface": "#382f25",
      "surface-container-lowest": "#ffffff",
      "on-secondary-fixed": "#1b1b1d",
      "on-primary": "#ffffff",
      "on-surface": "#221a12",
      "error": "#ba1a1a"
    },
    "borderRadius": {
      "DEFAULT": "0px",
      "lg": "0px",
      "xl": "0px",
      "full": "9999px"
    },
    "spacing": {
      "stack-md": "16px",
      "stack-lg": "32px",
      "unit": "4px",
      "margin": "64px",
      "gutter": "24px",
      "stack-sm": "8px",
      "section-padding": "120px"
    },
    "fontFamily": {
      "body-lg": [
        "DM Sans",
        "Inter"
      ],
      "h3": [
        "Lexend"
      ],
      "body-md": [
        "DM Sans",
        "Inter"
      ],
      "h2": [
        "Lexend"
      ],
      "h1": [
        "Bebas Neue"
      ],
      "label-caps": [
        "Lexend"
      ]
    },
    "fontSize": {
      "body-lg": [
        "18px",
        {
          "lineHeight": "1.6",
          "fontWeight": "400"
        }
      ],
      "h3": [
        "32px",
        {
          "lineHeight": "1.2",
          "letterSpacing": "-0.01em",
          "fontWeight": "700"
        }
      ],
      "body-md": [
        "16px",
        {
          "lineHeight": "1.5",
          "fontWeight": "400"
        }
      ],
      "h2": [
        "48px",
        {
          "lineHeight": "1.1",
          "letterSpacing": "-0.02em",
          "fontWeight": "800"
        }
      ],
      "h1": [
        "120px",
        {
          "lineHeight": "1.0",
          "letterSpacing": "0.02em",
          "fontWeight": "400"
        }
      ],
      "label-caps": [
        "14px",
        {
          "lineHeight": "1.0",
          "letterSpacing": "0.1em",
          "fontWeight": "600"
        }
      ]
    }
  }
},
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
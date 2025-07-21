/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        menthe: "#09642aff",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        labecare: {
          primary: "#22C55E",      // ✅ vert menthe
          secondary: "#1b3b7fff",    // bleu soutien
          accent: "#8B5CF6",       // violet doux
          neutral: "#3D4451",      // texte neutre
          "base-100": "#F9FAFB",   // fond clair
          info: "#38BDF8",
          success: "#22C55E",
          warning: "#FBBF24",
          error: "#EF4444",
        },
      },
    ],
  },
};

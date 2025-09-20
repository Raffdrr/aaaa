/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    {
      pattern: /(bg|from|via|to|border|text|fill|ring)-(amber|sky|rose|pink|green|purple|teal|emerald|yellow)-(50|100|200|300|400|500|600|700|800)/,
      variants: ['hover', 'focus'],
    },
    {
      pattern: /bg-(amber|sky|rose|pink|green|purple|teal|emerald|yellow)-500\/(20|30|50)/,
    },
    {
      pattern: /border-(rose|amber|indigo|pink|amber)-500\/(30|40)/,
    },
    'fill-rose-100/70',
    'text-rose-600',
    'text-rose-500',
    'border-rose-500/30',
    'bg-rose-100',
    'text-rose-700',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

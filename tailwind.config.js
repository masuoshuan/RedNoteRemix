/** @type {import('tailwindcss').Config} */
module.exports = {
  prefix: 'rn-',
  content: [
    "./components/**/*.{ts,tsx}",
    "./contents/**/*.{ts,tsx}",
    "./utils/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'xiaohongshu-red': '#FF2442',
      },
    },
  },
  plugins: [],
}

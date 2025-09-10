/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    '@tailwindcss/postcss': {},   // ✅ updated to new PostCSS plugin
    autoprefixer: {},             // ✅ recommended for browser compatibility
  },
}

export default config

import tailwindConfig from '@femm/tailwind-config'

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [tailwindConfig],
  content: [
    './docs/**/*.{md,html,vue,js,ts}',
    './docs/.vitepress/**/*.{js,ts,vue}',
    '!./docs/.vitepress/{cache,.temp,dist}/**',
    './node_modules/vitepress-plugin-pagefind/src/Search.vue',
  ],
  options: {
    safelist: ['html', 'body'],
  },
}

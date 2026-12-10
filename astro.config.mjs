// @ts-check
import process from 'node:process';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';

// https://astro.build/config
export default defineConfig({
  site: 'https://migasdelcielo.github.io',
  base: isGitHubPages ? '/plantillascanva' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
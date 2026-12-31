// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import tailwindcss from "@tailwindcss/vite";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// https://astro.build/config
export default defineConfig({
	site: "https://calculuscode.dev",
	integrations: [react(), mdx(), sitemap()],
	markdown: {
		processor: unified({
			remarkPlugins: [remarkMath],
			rehypePlugins: [rehypeKatex],
			gfm: true,
		}),
		shikiConfig: {
			themes: {
				light: "github-light",
				dark: "github-dark-dimmed",
			},
			wrap: false,
		},
	},
	vite: {
		plugins: [tailwindcss()],
	},
});

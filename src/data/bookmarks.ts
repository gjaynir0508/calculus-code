export type BookmarkCategory = "Inspiration" | "UI Library" | "Tooling" | "Open Source";

export interface BookmarkItem {
	title: string;
	url: string;
	author: string;
	category: BookmarkCategory;
	note: string;
}

/**
 * Editable curated bookmarks shelf displayed on /bookmarks.
 * Add or remove entries here anytime.
 */
export const bookmarks: BookmarkItem[] = [
	{
		title: "wizaye.is-a.dev",
		url: "https://wizaye.is-a.dev/",
		author: "Vijay Gatla",
		category: "Inspiration",
		note: "Minimal portfolio with crisp footer specs, theme options, code labels, and expandable Mermaid diagrams.",
	},
	{
		title: "mohammed-imaduddin.com",
		url: "https://mohammed-imaduddin.com/blog/",
		author: "Mohammed Imaduddin",
		category: "Inspiration",
		note: "Terminal-themed engineering blog with candid write-ups on open source, GSoC, LFX, and security work.",
	},
	{
		title: "chanhdai.com",
		url: "https://chanhdai.com/",
		author: "Chánh Đại",
		category: "Inspiration",
		note: "Detail-focused portfolio featuring a ⌘K command palette, grouped timeline, bookshelf, and llms.txt.",
	},
	{
		title: "codeforces.com",
		url: "https://codeforces.com/",
		author: "Codeforces",
		category: "Inspiration",
		note: "Classic competitive programming typography: Verdana headings, all-caps Cuprum navigation, and Helvetica Neue body text.",
	},
	{
		title: "shadcn/ui",
		url: "https://ui.shadcn.com/",
		author: "shadcn",
		category: "UI Library",
		note: "Accessible, composable React primitives that you own directly in your codebase.",
	},
	{
		title: "Tailwind CSS",
		url: "https://tailwindcss.com/",
		author: "Tailwind Labs",
		category: "UI Library",
		note: "Utility-first CSS framework with CSS-first theming in v4.",
	},
	{
		title: "Astro",
		url: "https://astro.build/",
		author: "withastro",
		category: "Tooling",
		note: "Content-first web framework with islands architecture, MDX, and built-in View Transitions.",
	},
	{
		title: "KaTeX",
		url: "https://katex.org/",
		author: "Khan Academy",
		category: "Tooling",
		note: "Fast, crisp math typesetting on the web.",
	},
	{
		title: "Mermaid",
		url: "https://mermaid.js.org/",
		author: "Mermaid",
		category: "Tooling",
		note: "Markdown-friendly diagrams rendered directly as SVGs.",
	},
	{
		title: "Pendulum",
		url: "https://pendulum.eustace.io/",
		author: "python-pendulum",
		category: "Open Source",
		note: "Clean, timezone-aware Python datetimes — home of my merged PR #902 adding Hindi locale support.",
	},
];

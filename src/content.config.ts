import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		tags: z
			.array(z.string())
			.default([])
			.transform((arr) =>
				Array.from(
					new Set(
						arr
							.map((t) =>
								t
									.toLowerCase()
									.trim()
									.replace(/[^a-z0-9]+/g, "-")
									.replace(/(^-|-$)/g, ""),
							)
							.filter(Boolean),
					),
				),
			),
		coverImage: z.string().optional(),
		coverAlt: z.string().optional(),
		featured: z.boolean().default(false),
		draft: z.boolean().default(false),
		math: z.boolean().default(false),
		sample: z.boolean().default(false),
		externalUrl: z.string().url().optional(),
		source: z.string().optional(),
		hideDate: z.boolean().default(false),
		kind: z.enum(["article", "journey"]).default("article"),
		journeyStatus: z.enum(["ongoing", "completed"]).default("ongoing"),
	}),
});

const projects = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		category: z.enum(["Full-Stack", "AI & Data", "Open Source", "Interactive"]),
		year: z.string(),
		stack: z.array(z.string()).default([]),
		featured: z.boolean().default(false),
		order: z.number().default(99),
		repoUrl: z.string().url().optional(),
		liveUrl: z.string().url().optional(),
		impact: z.string().optional(),
		coverImage: z.string().optional(),
		coverAlt: z.string().optional(),
	}),
});

export const collections = { blog, projects };

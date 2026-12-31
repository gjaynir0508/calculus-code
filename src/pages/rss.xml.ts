import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { profile } from "@/data/profile";

export async function GET(context: APIContext) {
	const posts = (await getCollection("blog"))
		.filter((post) => !post.data.draft)
		.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

	return rss({
		title: `${profile.siteName} — Blog`,
		description: profile.siteDescription,
		site: context.site ?? "https://calculuscode.dev",
		items: posts.map((post) => ({
			title: post.data.title,
			pubDate: post.data.pubDate,
			description: post.data.description,
			link: post.data.externalUrl ?? `/blog/${post.id}/`,
			categories: post.data.tags,
		})),
		customData: `<language>en-us</language>`,
	});
}

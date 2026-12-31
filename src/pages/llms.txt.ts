import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { profile } from "@/data/profile";
import { bookmarks } from "@/data/bookmarks";

export async function GET(context: APIContext) {
	const siteUrl = (context.site ?? new URL("https://calculuscode.dev")).toString().replace(/\/$/, "");
	const projects = (await getCollection("projects")).sort((a, b) => a.data.order - b.data.order);
	const posts = (await getCollection("blog"))
		.filter((p) => !p.data.draft)
		.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

	const experienceLines = profile.experienceGroups.flatMap((group) => [
		`### ${group.company} (${group.location})`,
		...group.roles.map((r) => `- **${r.role}** (${r.period}): ${r.summary}`),
	]);

	const lines = [
		`# ${profile.siteName} — ${profile.name}`,
		"",
		`> ${profile.siteDescription}`,
		"",
		`- Name: ${profile.name}`,
		`- Role: ${profile.roleHeadline}`,
		`- Location: ${profile.location}`,
		`- Website: ${siteUrl}`,
		`- GitHub: ${profile.socials.github}`,
		`- LinkedIn: ${profile.socials.linkedin}`,
		`- LeetCode: ${profile.socials.leetcode}`,
		`- Codeforces: ${profile.socials.codeforces}`,
		`- CodeChef: ${profile.socials.codechef}`,
		"",
		"## Pages",
		`- [Home](${siteUrl}/)`,
		`- [Projects](${siteUrl}/projects)`,
		`- [Blog](${siteUrl}/blog)`,
		`- [About](${siteUrl}/about)`,
		`- [Bookmarks](${siteUrl}/bookmarks)`,
		`- [Credits](${siteUrl}/credits)`,
		`- [RSS Feed](${siteUrl}/rss.xml)`,
		"",
		"## Experience",
		...experienceLines,
		"",
		"## Projects",
		...projects.map((p) => {
			const links = [
				p.data.liveUrl ? `[Live](${p.data.liveUrl})` : null,
				p.data.repoUrl ? `[Source](${p.data.repoUrl})` : null,
			]
				.filter(Boolean)
				.join(" · ");
			return `- [${p.data.title}](${siteUrl}/projects/${p.id}) (${p.data.year}, ${p.data.category}): ${p.data.summary}${links ? ` — ${links}` : ""}`;
		}),
		"",
		"## Writing",
		...posts.map((post) => {
			const href = post.data.externalUrl ?? `${siteUrl}/blog/${post.id}`;
			return `- [${post.data.title}](${href}): ${post.data.description}`;
		}),
		"",
		"## Highlights",
		...profile.highlights.map((h) => `- **${h.label}**: ${h.value} — ${h.detail}`),
		"",
		"## Bookmarks",
		...bookmarks.map((b) => `- [${b.title}](${b.url}) (${b.category}): ${b.note}`),
		"",
	];

	return new Response(lines.join("\n"), {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
}

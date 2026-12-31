export function getReadingTime(content: string | undefined): string {
	if (!content) return "1 min read";
	const cleaned = content
		.replace(/```[\s\S]*?```/g, " ")
		.replace(/<[^>]+>/g, " ")
		.replace(/import\s+.*$/gm, " ")
		.replace(/[#>*_`[\]()]/g, " ");
	const words = cleaned.trim().split(/\s+/).filter(Boolean).length;
	const minutes = Math.max(1, Math.ceil(words / 210));
	return `${minutes} min read`;
}

export function formatDate(date: Date): string {
	return date.toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
	});
}

export function slugifyTag(tag: string): string {
	return tag
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/(^-|-$)/g, "");
}

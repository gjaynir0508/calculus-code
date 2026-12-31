import React, { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";

export interface BlogListItem {
	slug: string;
	title: string;
	description: string;
	pubDateFormatted: string;
	pubDateIso: string;
	hideDate?: boolean;
	readingTime: string;
	tags: string[];
	coverImage?: string;
	coverAlt?: string;
	sample?: boolean;
	externalUrl?: string;
	source?: string;
}

interface Props {
	posts: BlogListItem[];
	initialTag?: string;
}

export function BlogList({ posts, initialTag = "All" }: Props) {
	const [query, setQuery] = useState("");
	const [selectedTag, setSelectedTag] = useState<string>(initialTag);

	const allTags = useMemo(() => {
		const counts = new Map<string, number>();
		for (const post of posts) {
			for (const tag of post.tags) {
				counts.set(tag, (counts.get(tag) ?? 0) + 1);
			}
		}
		return Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
	}, [posts]);

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		return posts.filter((post) => {
			const matchesTag = selectedTag === "All" || post.tags.includes(selectedTag);
			if (!matchesTag) return false;
			if (!q) return true;
			return (
				post.title.toLowerCase().includes(q) ||
				post.description.toLowerCase().includes(q) ||
				post.tags.some((t) => t.toLowerCase().includes(q)) ||
				(post.source?.toLowerCase().includes(q) ?? false)
			);
		});
	}, [posts, query, selectedTag]);

	const hasFilters = query.trim().length > 0 || selectedTag !== "All";

	return (
		<div>
			{/* Search & Tag Controls */}
			<div className="mb-10 space-y-4 border-b border-border pb-6">
				<div className="relative max-w-md">
					<Search
						className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
						aria-hidden="true"
					/>
					<input
						type="search"
						id="blog-search-input"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Search posts by title, topic, or tag…"
						aria-label="Search blog posts"
						className="h-10 w-full rounded-md border border-input bg-surface-elevated pr-9 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
					/>
					{query && (
						<button
							type="button"
							onClick={() => setQuery("")}
							aria-label="Clear search"
							className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded p-0.5 text-muted-foreground hover:text-foreground"
						>
							<X className="h-3.5 w-3.5" />
						</button>
					)}
				</div>

				<div className="flex flex-wrap items-center gap-2">
					<button
						type="button"
						onClick={() => setSelectedTag("All")}
						className={[
							"cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs transition-colors",
							selectedTag === "All"
								? "bg-primary text-primary-foreground"
								: "bg-surface text-muted-foreground hover:text-foreground",
						].join(" ")}
					>
						All ({posts.length})
					</button>
					{allTags.map(([tag, count]) => {
						const active = selectedTag === tag;
						return (
							<button
								key={tag}
								type="button"
								onClick={() => setSelectedTag(active ? "All" : tag)}
								className={[
									"cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs transition-colors",
									active
										? "bg-brand text-primary-foreground dark:text-background"
										: "bg-surface text-muted-foreground hover:text-foreground",
								].join(" ")}
							>
								{tag} <span className="opacity-65">({count})</span>
							</button>
						);
					})}

					{hasFilters && (
						<button
							type="button"
							onClick={() => {
								setQuery("");
								setSelectedTag("All");
							}}
							className="ml-1 cursor-pointer font-mono text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
						>
							Reset
						</button>
					)}
				</div>
			</div>

			{/* Results */}
			{filtered.length === 0 ? (
				<div className="rounded-lg border border-border bg-surface/50 px-6 py-12 text-center">
					<p className="font-serif text-xl text-foreground">No matching posts found.</p>
					<p className="mt-2 text-sm text-muted-foreground">
						Try a different keyword or clear the active tag filter.
					</p>
				</div>
			) : (
				<div className="divide-y divide-border border-b border-border">
					{filtered.map((post) => {
						const isExternal = Boolean(post.externalUrl);
						const href = post.externalUrl ?? `/blog/${post.slug}`;
						const linkProps = isExternal
							? { target: "_blank", rel: "noopener noreferrer" }
							: {};

						return (
							<article
								key={post.slug}
								className={[
									"group grid gap-5 py-8",
									post.coverImage
										? "sm:grid-cols-[1fr_200px] sm:items-start sm:gap-8"
										: "sm:grid-cols-[1fr_auto] sm:items-start sm:gap-8",
								].join(" ")}
							>
								<div className="space-y-2.5">
									<div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
										{post.source && (
											<span className="font-medium text-brand">{post.source}</span>
										)}
										{!post.hideDate && (
											<>
												{post.source && <span>&middot;</span>}
												<time dateTime={post.pubDateIso}>{post.pubDateFormatted}</time>
											</>
										)}
										{!isExternal && (
											<>
												<span>&middot;</span>
												<span>{post.readingTime}</span>
											</>
										)}
										{post.sample && (
											<>
												<span>&middot;</span>
												<span className="text-brand">Sample</span>
											</>
										)}
									</div>

									<h2 className="font-serif text-2xl leading-snug font-normal tracking-tight text-foreground transition-colors group-hover:text-brand sm:text-[1.7rem]">
										<a href={href} {...linkProps}>
											{post.title}
										</a>
									</h2>

									<p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
										{post.description}
									</p>

									<div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 font-mono text-[11px] text-muted-foreground">
										{post.tags.map((tag) => (
											<button
												key={tag}
												type="button"
												onClick={() => setSelectedTag(tag)}
												className="cursor-pointer transition-colors hover:text-brand"
											>
												#{tag}
											</button>
										))}
									</div>
								</div>

								{post.coverImage ? (
									<a
										href={href}
										{...linkProps}
										className="block overflow-hidden rounded-md border border-border bg-surface"
									>
										<img
											src={post.coverImage}
											alt={post.coverAlt ?? post.title}
											width="400"
											height="250"
											loading="lazy"
											className="editorial-artwork aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
										/>
									</a>
								) : (
									<a
										href={href}
										{...linkProps}
										className="inline-flex shrink-0 items-center gap-1 pt-1 font-mono text-xs text-foreground transition-colors group-hover:text-brand"
									>
										{isExternal ? `Read on ${post.source ?? "site"}` : "Read post"}
										<ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
									</a>
								)}
							</article>
						);
					})}
				</div>
			)}
		</div>
	);
}

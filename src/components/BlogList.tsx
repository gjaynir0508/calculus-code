import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export interface BlogListItem {
	slug: string;
	title: string;
	description: string;
	pubDateFormatted: string;
	pubDateIso: string;
	updatedDateFormatted?: string;
	hideDate?: boolean;
	readingTime: string;
	tags: string[];
	coverImage?: string;
	coverAlt?: string;
	sample?: boolean;
	externalUrl?: string;
	source?: string;
	kind?: "article" | "journey";
	journeyStatus?: "ongoing" | "completed";
}

interface Props {
	posts: BlogListItem[];
	initialTag?: string;
}

export function BlogList({ posts, initialTag = "All" }: Props) {
	const [query, setQuery] = useState("");
	const [selectedTag, setSelectedTag] = useState<string>(initialTag);
	const [onlyJourneys, setOnlyJourneys] = useState(false);
	const hydratedRef = useRef(false);

	useEffect(() => {
		setSelectedTag(initialTag);
	}, [initialTag]);

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const urlQuery = params.get("q");
		const urlTag = params.get("tag");
		const urlKind = params.get("kind");
		if (urlQuery) setQuery(urlQuery);
		if (urlKind === "journey") setOnlyJourneys(true);
		if (urlTag && initialTag === "All") {
			const matched = posts.some((p) => p.tags.includes(urlTag));
			if (matched) setSelectedTag(urlTag);
		}
		hydratedRef.current = true;
	}, [initialTag, posts]);

	useEffect(() => {
		if (!hydratedRef.current) return;
		const url = new URL(window.location.href);
		const trimmed = query.trim();
		if (trimmed) {
			url.searchParams.set("q", trimmed);
		} else {
			url.searchParams.delete("q");
		}
		if (onlyJourneys) {
			url.searchParams.set("kind", "journey");
		} else {
			url.searchParams.delete("kind");
		}
		url.searchParams.delete("tag");
		const targetPath = selectedTag !== "All" ? `/blog/tags/${selectedTag}` : "/blog";
		const search = url.searchParams.toString();
		const next = `${targetPath}${search ? `?${search}` : ""}${url.hash}`;
		const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
		if (next !== current) {
			window.history.replaceState(null, "", next);
		}
	}, [query, selectedTag, onlyJourneys]);

	const journeyCount = useMemo(
		() => posts.filter((p) => p.kind === "journey").length,
		[posts],
	);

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
			if (onlyJourneys && post.kind !== "journey") return false;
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
	}, [posts, query, selectedTag, onlyJourneys]);

	const hasFilters = query.trim().length > 0 || selectedTag !== "All" || onlyJourneys;

	return (
		<div>
			{/* Search & Tag Controls */}
			<div className="mb-10 space-y-4 border-b border-border pb-6">
				<div className="relative max-w-md">
					<Search
						className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
						aria-hidden="true"
					/>
					<Input
						type="search"
						id="blog-search-input"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Search posts by title, topic, or tag…"
						aria-label="Search blog posts"
						className="pr-9 pl-9"
					/>
					{query && (
						<Button
							type="button"
							variant="ghost"
							size="icon-sm"
							onClick={() => setQuery("")}
							aria-label="Clear search"
							className="absolute top-1/2 right-1.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
						>
							<X className="h-3.5 w-3.5" />
						</Button>
					)}
				</div>

				<div className="flex flex-wrap items-center gap-2">
					<Button
						type="button"
						variant={selectedTag === "All" && !onlyJourneys ? "default" : "secondary"}
						size="sm"
						onClick={() => {
							setSelectedTag("All");
							setOnlyJourneys(false);
						}}
						className="h-7 px-2.5 font-mono text-xs"
					>
						All ({posts.length})
					</Button>
					{journeyCount > 0 && (
						<Button
							type="button"
							variant={onlyJourneys ? "brand" : "secondary"}
							size="sm"
							onClick={() => setOnlyJourneys((prev) => !prev)}
							className="h-7 gap-1.5 px-2.5 font-mono text-xs"
						>
							<span className="inline-block size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
							Journeys <span className="opacity-65">({journeyCount})</span>
						</Button>
					)}
					{allTags.map(([tag, count]) => {
						const active = selectedTag === tag;
						return (
							<Button
								key={tag}
								type="button"
								variant={active ? "brand" : "secondary"}
								size="sm"
								onClick={() => setSelectedTag(active ? "All" : tag)}
								className="h-7 px-2.5 font-mono text-xs"
							>
								{tag} <span className="opacity-65">({count})</span>
							</Button>
						);
					})}

					{hasFilters && (
						<Button
							type="button"
							variant="link"
							size="sm"
							onClick={() => {
								setQuery("");
								setSelectedTag("All");
								setOnlyJourneys(false);
							}}
							className="h-7 px-2 font-mono text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
						>
							Reset
						</Button>
					)}
				</div>
			</div>

			{/* Results */}
			{filtered.length === 0 ? (
				<Card className="bg-surface/50 px-6 py-12 text-center">
					<p className="font-serif text-xl text-foreground">No matching posts found.</p>
					<p className="mt-2 text-sm text-muted-foreground">
						Try a different keyword or clear the active filter.
					</p>
				</Card>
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
										{post.kind === "journey" && (
											<span
												className={
													post.journeyStatus === "completed"
														? "inline-flex items-center rounded-full border border-border bg-muted px-2 py-0.5 text-[10px] font-medium tracking-wide text-muted-foreground uppercase"
														: "inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium tracking-wide text-emerald-700 uppercase dark:text-emerald-400"
												}
											>
												Journey
											</span>
										)}
										{post.source && (
											<span className="font-medium text-brand">{post.source}</span>
										)}
										{!post.hideDate && (
											<>
												{(post.source || post.kind === "journey") && <span>&middot;</span>}
												<time dateTime={post.pubDateIso}>
													{post.updatedDateFormatted
														? `Updated ${post.updatedDateFormatted}`
														: post.pubDateFormatted}
												</time>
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

									<h2 className="font-serif text-2xl leading-snug font-normal tracking-tight text-foreground sm:text-[1.7rem]">
										<a
											href={href}
											{...linkProps}
											className="transition-colors hover:text-brand hover:underline hover:underline-offset-4"
										>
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
										className="group/link block overflow-hidden rounded-md border border-border bg-surface"
									>
										<img
											src={post.coverImage}
											alt={post.coverAlt ?? post.title}
											width="400"
											height="250"
											loading="lazy"
											className="editorial-artwork aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover/link:scale-[1.03]"
										/>
									</a>
								) : (
									<a
										href={href}
										{...linkProps}
										className="group/link inline-flex shrink-0 items-center gap-1 pt-1 font-mono text-xs text-foreground transition-colors hover:text-brand"
									>
										{isExternal ? `Read on ${post.source ?? "site"}` : "Read post"}
										<ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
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

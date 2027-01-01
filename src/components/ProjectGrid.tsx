import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export interface ProjectCardData {
	slug: string;
	title: string;
	summary: string;
	category: "Full-Stack" | "AI & Data" | "Open Source" | "Interactive";
	year: string;
	stack: string[];
	impact?: string;
	repoUrl?: string;
	liveUrl?: string;
	featured?: boolean;
}

const CATEGORIES = ["All", "Full-Stack", "AI & Data", "Open Source", "Interactive"] as const;

export function ProjectGrid({ projects }: { projects: ProjectCardData[] }) {
	const [query, setQuery] = useState("");
	const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
	const hydratedRef = useRef(false);

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const urlQuery = params.get("q");
		const urlCategory = params.get("category");
		if (urlQuery) setQuery(urlQuery);
		if (urlCategory && (CATEGORIES as readonly string[]).includes(urlCategory)) {
			setActiveCategory(urlCategory as (typeof CATEGORIES)[number]);
		}
		hydratedRef.current = true;
	}, []);

	useEffect(() => {
		if (!hydratedRef.current) return;
		const url = new URL(window.location.href);
		const trimmed = query.trim();
		if (trimmed) {
			url.searchParams.set("q", trimmed);
		} else {
			url.searchParams.delete("q");
		}
		if (activeCategory !== "All") {
			url.searchParams.set("category", activeCategory);
		} else {
			url.searchParams.delete("category");
		}
		const next = `${url.pathname}${url.search}${url.hash}`;
		const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
		if (next !== current) {
			window.history.replaceState(null, "", next);
		}
	}, [query, activeCategory]);

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		return projects.filter((p) => {
			const matchesCategory = activeCategory === "All" || p.category === activeCategory;
			if (!matchesCategory) return false;
			if (!q) return true;
			return (
				p.title.toLowerCase().includes(q) ||
				p.summary.toLowerCase().includes(q) ||
				p.category.toLowerCase().includes(q) ||
				p.stack.some((s) => s.toLowerCase().includes(q)) ||
				(p.impact?.toLowerCase().includes(q) ?? false)
			);
		});
	}, [projects, query, activeCategory]);

	const hasFilters = query.trim().length > 0 || activeCategory !== "All";

	return (
		<div>
			<div className="mb-8 space-y-4 border-b border-border pb-5">
				<div className="relative max-w-md">
					<Search
						className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
						aria-hidden="true"
					/>
					<Input
						type="search"
						id="project-search-input"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Search projects by name, stack, or topic…"
						aria-label="Search projects"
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

				<div
					role="tablist"
					aria-label="Filter projects by category"
					className="flex flex-wrap items-center gap-2"
				>
					{CATEGORIES.map((category) => {
						const active = activeCategory === category;
						const count =
							category === "All"
								? projects.length
								: projects.filter((p) => p.category === category).length;

						return (
							<Button
								key={category}
								type="button"
								role="tab"
								variant={active ? "default" : "ghost"}
								size="sm"
								aria-selected={active}
								id={`filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
								onClick={() => setActiveCategory(category)}
								className="font-mono"
							>
								{category} <span className="opacity-65">({count})</span>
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
								setActiveCategory("All");
							}}
							className="px-2 font-mono text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
						>
							Reset
						</Button>
					)}
				</div>
			</div>

			{filtered.length === 0 ? (
				<Card className="bg-surface/50 px-6 py-12 text-center">
					<p className="font-serif text-xl text-foreground">No matching projects found.</p>
					<p className="mt-2 text-sm text-muted-foreground">
						Try a different keyword or clear the active category filter.
					</p>
				</Card>
			) : (
			<div className="grid gap-4">
				{filtered.map((project) => (
					<Card
						key={project.slug}
						className="transition-colors hover:bg-surface/40"
					>
						<div className="grid gap-4 p-6 sm:grid-cols-[128px_1fr_auto] sm:items-start sm:gap-6">
							<div className="flex items-center gap-2 sm:flex-col sm:items-start sm:gap-1.5">
								<span className="font-mono text-xs text-muted-foreground">{project.year}</span>
								<Badge variant="brand">{project.category}</Badge>
							</div>

							<div className="space-y-2.5">
								<h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">
									<a
										href={`/projects/${project.slug}`}
										className="transition-colors hover:text-brand hover:underline hover:underline-offset-4 focus:outline-none focus-visible:text-brand"
									>
										{project.title}
									</a>
								</h2>
								<p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
									{project.summary}
								</p>
								<div className="flex flex-wrap items-center gap-1.5 pt-0.5">
									{project.stack.map((tech) => (
										<Badge key={tech} variant="secondary" className="font-mono text-[11px]">
											{tech}
										</Badge>
									))}
								</div>
							</div>

							<div className="flex items-center gap-2 pt-1 sm:flex-col sm:items-end">
								<a
									href={`/projects/${project.slug}`}
									className="group/link inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-accent hover:text-brand"
								>
									Read notes
									<ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
								</a>
								{project.repoUrl &&
									(() => {
										const prMatch = project.repoUrl.match(/\/pull\/(\d+)/i);
										const label = prMatch ? `PR #${prMatch[1]}` : "Source";
										return (
											<a
												href={project.repoUrl}
												target="_blank"
												rel="noopener noreferrer"
												className="px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:text-brand"
											>
												{label} ↗
											</a>
										);
									})()}
							</div>
						</div>
					</Card>
				))}
			</div>
			)}
		</div>
	);
}

import React, { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";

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
	const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");

	const filtered = useMemo(() => {
		if (activeCategory === "All") return projects;
		return projects.filter((p) => p.category === activeCategory);
	}, [projects, activeCategory]);

	return (
		<div>
			<div
				role="tablist"
				aria-label="Filter projects by category"
				className="mb-10 flex flex-wrap items-center gap-2 border-b border-border pb-4"
			>
				{CATEGORIES.map((category) => {
					const active = activeCategory === category;
					const count =
						category === "All"
							? projects.length
							: projects.filter((p) => p.category === category).length;

					return (
						<button
							key={category}
							type="button"
							role="tab"
							aria-selected={active}
							id={`filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
							onClick={() => setActiveCategory(category)}
							className={[
								"cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs transition-colors",
								active
									? "bg-primary text-primary-foreground"
									: "text-muted-foreground hover:bg-surface hover:text-foreground",
							].join(" ")}
						>
							{category} <span className="opacity-65">({count})</span>
						</button>
					);
				})}
			</div>

			<div className="divide-y divide-border border-b border-border">
				{filtered.map((project) => (
					<article
						key={project.slug}
						className="group grid gap-4 py-7 transition-colors sm:grid-cols-[120px_1fr_auto] sm:items-start sm:gap-8"
					>
						<div className="flex items-center gap-3 font-mono text-xs text-muted-foreground sm:flex-col sm:items-start sm:gap-1">
							<span>{project.year}</span>
							<span className="text-brand">{project.category}</span>
						</div>

						<div className="space-y-2">
							<h2 className="font-serif text-2xl font-medium tracking-tight text-foreground transition-colors group-hover:text-brand">
								<a href={`/projects/${project.slug}`} className="focus:outline-none">
									{project.title}
								</a>
							</h2>
							<p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
								{project.summary}
							</p>
							<div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 font-mono text-xs text-muted-foreground/85">
								{project.stack.map((tech, idx) => (
									<span key={tech}>
										{tech}
										{idx < project.stack.length - 1 && (
											<span className="ml-3 text-border-strong">&middot;</span>
										)}
									</span>
								))}
							</div>
						</div>

						<div className="flex items-center gap-4 pt-1 sm:flex-col sm:items-end">
							<a
								href={`/projects/${project.slug}`}
								className="inline-flex items-center gap-1 font-mono text-xs text-foreground transition-colors hover:text-brand"
							>
								Read notes
								<ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
							</a>
							{project.repoUrl && (() => {
								const prMatch = project.repoUrl.match(/\/pull\/(\d+)/i);
								const label = prMatch ? `PR #${prMatch[1]}` : "Source";
								return (
									<a
										href={project.repoUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="font-mono text-xs text-muted-foreground transition-colors hover:text-brand"
									>
										{label} ↗
									</a>
								);
							})()}
						</div>
					</article>
				))}
			</div>
		</div>
	);
}

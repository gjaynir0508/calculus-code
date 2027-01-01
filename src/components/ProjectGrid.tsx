import React, { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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
				className="mb-8 flex flex-wrap items-center gap-2 border-b border-border pb-4"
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
			</div>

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
		</div>
	);
}

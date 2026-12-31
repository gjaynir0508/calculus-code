import React, { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { BookmarkItem } from "@/data/bookmarks";

const CATEGORIES = ["All", "Inspiration", "UI Library", "Tooling", "Open Source"] as const;

export function BookmarkShelf({ items }: { items: BookmarkItem[] }) {
	const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");

	const filtered = useMemo(() => {
		if (activeCategory === "All") return items;
		return items.filter((item) => item.category === activeCategory);
	}, [items, activeCategory]);

	return (
		<div>
			<div
				role="tablist"
				aria-label="Filter bookmarks by category"
				className="mb-8 flex flex-wrap items-center gap-2 border-b border-border pb-4"
			>
				{CATEGORIES.map((category) => {
					const active = activeCategory === category;
					const count =
						category === "All"
							? items.length
							: items.filter((item) => item.category === category).length;

					return (
						<Button
							key={category}
							type="button"
							role="tab"
							variant={active ? "default" : "ghost"}
							size="sm"
							aria-selected={active}
							onClick={() => setActiveCategory(category)}
							className="font-mono"
						>
							{category} <span className="opacity-65">({count})</span>
						</Button>
					);
				})}
			</div>

			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{filtered.map((item) => (
					<a
						key={item.url}
						href={item.url}
						target="_blank"
						rel="noopener noreferrer"
						className="group block h-full"
					>
						<Card className="h-full justify-between transition-all hover:border-border-strong hover:shadow-sm">
							<CardHeader className="gap-2.5 pb-2">
								<div className="flex items-center justify-between gap-2">
									<Badge variant={item.category === "Inspiration" ? "brand" : "secondary"}>
										{item.category}
									</Badge>
									<ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
								</div>
								<CardTitle className="transition-colors group-hover:text-brand">
									{item.title}
								</CardTitle>
								<CardDescription>{item.note}</CardDescription>
							</CardHeader>
							<CardContent className="pt-2 pb-5">
								<p className="font-mono text-[11px] text-muted-foreground">{item.author}</p>
							</CardContent>
						</Card>
					</a>
				))}
			</div>
		</div>
	);
}

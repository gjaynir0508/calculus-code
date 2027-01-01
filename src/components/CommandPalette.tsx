import React, { useEffect, useMemo, useRef, useState } from "react";
import {
	ArrowUpRight,
	BookOpen,
	Bookmark,
	Code2,
	Copy,
	FileText,
	Home,
	Laptop,
	Moon,
	Rss,
	Search,
	Sun,
	User,
	Sparkles,
	X,
} from "lucide-react";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

export interface CommandItemData {
	id: string;
	group: "Pages" | "Projects" | "Writing" | "Theme" | "Actions";
	label: string;
	description?: string;
	href?: string;
	external?: boolean;
	action?: "theme-system" | "theme-light" | "theme-dark" | "copy-svg";
	keywords?: string;
}

const MARK_SVG = `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M25.6 5.13L17.02 27.21H14.62L6.04 5.13H8.62L11.41 12.27H20.26L23.05 5.13H25.6ZM19.33 14.67H12.34L15.82 23.7L19.33 14.67Z" fill="currentColor"/></svg>`;

declare global {
	interface Window {
		__applyThemeMode?: (mode: "system" | "light" | "dark", persist?: boolean) => void;
	}
}

function getItemIcon(item: CommandItemData) {
	if (item.action === "theme-system") return <Laptop className="h-4 w-4 text-muted-foreground" />;
	if (item.action === "theme-light") return <Sun className="h-4 w-4 text-muted-foreground" />;
	if (item.action === "theme-dark") return <Moon className="h-4 w-4 text-muted-foreground" />;
	if (item.action === "copy-svg") return <Copy className="h-4 w-4 text-muted-foreground" />;
	if (item.href === "/") return <Home className="h-4 w-4 text-muted-foreground" />;
	if (item.href === "/projects") return <Code2 className="h-4 w-4 text-muted-foreground" />;
	if (item.href === "/blog") return <BookOpen className="h-4 w-4 text-muted-foreground" />;
	if (item.href === "/about") return <User className="h-4 w-4 text-muted-foreground" />;
	if (item.href === "/bookmarks") return <Bookmark className="h-4 w-4 text-muted-foreground" />;
	if (item.href === "/credits") return <Sparkles className="h-4 w-4 text-muted-foreground" />;
	if (item.href === "/rss.xml") return <Rss className="h-4 w-4 text-muted-foreground" />;
	if (item.group === "Projects") return <Code2 className="h-4 w-4 text-muted-foreground" />;
	if (item.group === "Writing") return <FileText className="h-4 w-4 text-muted-foreground" />;
	return <ArrowUpRight className="h-4 w-4 text-muted-foreground" />;
}

const GROUP_ORDER: Array<CommandItemData["group"]> = [
	"Pages",
	"Projects",
	"Writing",
	"Theme",
	"Actions",
];

export function CommandPalette({ items }: { items: CommandItemData[] }) {
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [activeIndex, setActiveIndex] = useState(0);
	const [toast, setToast] = useState<string | null>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLDivElement>(null);

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return items;
		return items.filter(
			(item) =>
				item.label.toLowerCase().includes(q) ||
				item.group.toLowerCase().includes(q) ||
				(item.description?.toLowerCase().includes(q) ?? false) ||
				(item.keywords?.toLowerCase().includes(q) ?? false),
		);
	}, [items, query]);

	const grouped = useMemo(() => {
		return GROUP_ORDER.map((group) => ({
			group,
			entries: filtered.filter((item) => item.group === group),
		})).filter((g) => g.entries.length > 0);
	}, [filtered]);

	const flatItems = useMemo(() => grouped.flatMap((g) => g.entries), [grouped]);

	useEffect(() => {
		setActiveIndex(0);
	}, [query, open]);

	useEffect(() => {
		if (!open || !listRef.current) return;
		const activeEl = listRef.current.querySelector<HTMLElement>('[data-active="true"]');
		activeEl?.scrollIntoView({ block: "nearest" });
	}, [activeIndex, open]);

	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setOpen((prev) => !prev);
			} else if (e.key === "Escape") {
				setOpen(false);
			}
		};
		const onOpenEvent = () => setOpen(true);

		window.addEventListener("keydown", onKeyDown);
		window.addEventListener("open-command-palette", onOpenEvent);
		return () => {
			window.removeEventListener("keydown", onKeyDown);
			window.removeEventListener("open-command-palette", onOpenEvent);
		};
	}, []);

	useEffect(() => {
		if (!open) {
			setQuery("");
			document.body.style.overflow = "";
			return;
		}
		document.body.style.overflow = "hidden";
		requestAnimationFrame(() => inputRef.current?.focus());
	}, [open]);

	const runItem = async (item: CommandItemData) => {
		if (item.action === "theme-system" || item.action === "theme-light" || item.action === "theme-dark") {
			const mode = item.action.replace("theme-", "") as "system" | "light" | "dark";
			window.__applyThemeMode?.(mode, true);
			setOpen(false);
			return;
		}

		if (item.action === "copy-svg") {
			try {
				await navigator.clipboard.writeText(MARK_SVG);
				setToast("Copied ∀ logo mark SVG");
				setTimeout(() => setToast(null), 1800);
			} catch {
				setToast("Could not copy SVG");
				setTimeout(() => setToast(null), 1800);
			}
			setOpen(false);
			return;
		}

		if (item.href) {
			setOpen(false);
			if (item.external) {
				window.open(item.href, "_blank", "noopener,noreferrer");
			} else {
				try {
					const { navigate } = await import("astro:transitions/client");
					navigate(item.href);
				} catch {
					window.location.href = item.href;
				}
			}
		}
	};

	const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (flatItems.length === 0) return;
		if (e.key === "ArrowDown") {
			e.preventDefault();
			setActiveIndex((prev) => (prev + 1) % flatItems.length);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			setActiveIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
		} else if (e.key === "Enter") {
			e.preventDefault();
			const selected = flatItems[activeIndex];
			if (selected) void runItem(selected);
		}
	};

	let flatCursor = -1;

	return (
		<>
			{toast && (
				<div
					role="status"
					className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 rounded-full border border-border-strong bg-primary px-4 py-1.5 font-mono text-xs text-primary-foreground shadow-lg"
				>
					{toast}
				</div>
			)}

			{open && (
				<div
					id="command-palette-backdrop"
					role="dialog"
					aria-modal="true"
					aria-label="Command palette"
					onClick={(e) => {
						if (e.target === e.currentTarget) setOpen(false);
					}}
					className="fixed inset-0 z-[65] flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-[2px]"
				>
					<div className="w-full max-w-lg overflow-hidden rounded-xl border border-border-strong bg-popover text-popover-foreground shadow-2xl">
						{/* Search header */}
						<div className="flex items-center gap-2.5 border-b border-border px-3.5 py-2.5">
							<Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
							<input
								ref={inputRef}
								id="command-palette-input"
								type="text"
								value={query}
								onChange={(e) => setQuery(e.target.value)}
								onKeyDown={onInputKeyDown}
								placeholder="Search pages, projects, posts, or commands…"
								aria-label="Search commands"
								className="h-8 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
							/>
							<button
								type="button"
								onClick={() => setOpen(false)}
								aria-label="Close command palette"
								className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
							>
								<X className="h-3.5 w-3.5" />
							</button>
						</div>

						{/* Results */}
						<div ref={listRef} className="max-h-[55vh] overflow-y-auto p-1.5">
							{grouped.length === 0 ? (
								<p className="py-10 text-center text-sm text-muted-foreground">
									No commands matching &ldquo;{query}&rdquo;.
								</p>
							) : (
								grouped.map((section) => (
									<div key={section.group} className="mb-2 last:mb-0">
										<p className="px-2.5 pt-2 pb-1 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
											{section.group}
										</p>
										{section.entries.map((item) => {
											flatCursor += 1;
											const currentIdx = flatCursor;
											const isActive = currentIdx === activeIndex;
											return (
												<button
													key={item.id}
													type="button"
													data-command-item={item.id}
													data-active={isActive ? "true" : undefined}
													onMouseEnter={() => setActiveIndex(currentIdx)}
													onClick={() => void runItem(item)}
													className={cn(
														"flex w-full cursor-pointer items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left text-sm transition-colors",
														isActive
															? "bg-accent text-accent-foreground"
															: "text-foreground/90 hover:bg-accent/60",
													)}
												>
													<span className="flex min-w-0 items-center gap-2.5">
														{getItemIcon(item)}
														<span className="truncate font-medium">{item.label}</span>
													</span>
													{item.external ? (
														<ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
													) : item.description ? (
														<span className="hidden shrink-0 font-mono text-[11px] text-muted-foreground sm:inline">
															{item.description}
														</span>
													) : null}
												</button>
											);
										})}
									</div>
								))
							)}
						</div>

						{/* Footer hints */}
						<div className="flex items-center justify-between border-t border-border bg-muted/50 px-3.5 py-2 text-[11px] text-muted-foreground">
							<span className="inline-flex items-center gap-2">
								<span className="inline-flex items-center gap-1">
									<Kbd>&uarr;</Kbd>
									<Kbd>&darr;</Kbd>
									navigate
								</span>
								<span className="inline-flex items-center gap-1">
									<Kbd>&crarr;</Kbd>
									select
								</span>
							</span>
							<span className="inline-flex items-center gap-1">
								<Kbd>Esc</Kbd>
								close
							</span>
						</div>
					</div>
				</div>
			)}
		</>
	);
}

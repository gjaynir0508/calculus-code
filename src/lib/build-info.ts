import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

let cachedSha: string | undefined;
let cachedVersions: Array<{ name: string; version: string }> | undefined;

export function getBuildSha(): string {
	if (cachedSha) return cachedSha;
	const envSha =
		process.env.VERCEL_GIT_COMMIT_SHA ||
		process.env.GITHUB_SHA ||
		process.env.COMMIT_REF;
	if (envSha) {
		cachedSha = envSha.slice(0, 7);
		return cachedSha;
	}
	try {
		cachedSha = execSync("git rev-parse --short HEAD", {
			stdio: ["ignore", "pipe", "ignore"],
		})
			.toString()
			.trim();
	} catch {
		cachedSha = "local";
	}
	return cachedSha;
}

export function getBuildDate(): string {
	return new Date().toISOString().slice(0, 10);
}

const KEY_PACKAGES = [
	"astro",
	"@astrojs/react",
	"@astrojs/mdx",
	"react",
	"tailwindcss",
	"@tailwindcss/typography",
	"mermaid",
	"katex",
	"lucide-react",
	"class-variance-authority",
];

export function getInstalledStackVersions(): Array<{ name: string; version: string }> {
	if (cachedVersions) return cachedVersions;
	try {
		const raw = readFileSync(resolve(process.cwd(), "package.json"), "utf-8");
		const pkg = JSON.parse(raw) as {
			dependencies?: Record<string, string>;
			devDependencies?: Record<string, string>;
		};
		const all = { ...pkg.devDependencies, ...pkg.dependencies };
		cachedVersions = KEY_PACKAGES.filter((name) => Boolean(all[name])).map((name) => ({
			name,
			version: all[name].replace(/^[~^]/, ""),
		}));
	} catch {
		cachedVersions = [];
	}
	return cachedVersions;
}

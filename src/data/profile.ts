/**
 * Central editable profile data for Calculus Code.
 * Update any field here — Home, About, Header, Footer, and llms.txt read directly from this file.
 */

export interface ExperienceRole {
	role: string;
	period: string;
	duration: string;
	summary: string;
	highlights: string[];
	current?: boolean;
}

export interface ExperienceGroup {
	company: string;
	location: string;
	current?: boolean;
	roles: ExperienceRole[];
}

export interface EducationItem {
	institution: string;
	degree: string;
	location: string;
	period: string;
	score: string;
}

export interface HighlightItem {
	label: string;
	value: string;
	detail: string;
	url?: string;
}

export interface SkillGroup {
	category: string;
	items: string[];
}

export const profile = {
	siteName: "Calculus Code",
	siteDescription:
		"Portfolio and engineering notebook of Jayanth Gudimella — Full-Stack Software Engineer at JPMorgan Chase & Co.",
	name: "Jayanth Gudimella",
	shortName: "Jayanth",
	roleHeadline: "Software Engineer I at JPMorgan Chase & Co.",
	location: "Hyderabad, India",
	heroStatement:
		"Building dependable full-stack systems and writing about the math beneath code.",
	heroBadges: ["CBIT '26 (AI & DS)", "GATE DA 2026 AIR 72"],
	aboutParagraphs: [
		"I'm a Software Engineer I at JPMorgan Chase & Co. working primarily on full-stack applications for internal tools — turning requirements into clear interfaces, reliable APIs, and maintainable systems.",
		"I graduated in April 2026 with a B.E. in Artificial Intelligence & Data Science from Chaitanya Bharathi Institute of Technology (CBIT), Hyderabad. I named this site Calculus Code because I enjoy the intersection of formal mathematical thinking and practical software engineering.",
		"Outside of day-to-day engineering, I contribute to open source, solve algorithmic problems on LeetCode, Codeforces, and CodeChef, and write technical notes on full-stack systems and machine learning.",
	],
	socials: {
		github: "https://github.com/gjaynir0508/",
		linkedin: "https://www.linkedin.com/in/jayanth-gudimella/",
		leetcode: "https://leetcode.com/u/gjaynir0508/",
		codechef: "https://www.codechef.com/users/gjaynir0508",
		codeforces: "https://codeforces.com/profile/gjaynir0508",
	},
	experienceGroups: [
		{
			company: "JPMorgan Chase & Co.",
			location: "Hyderabad",
			current: true,
			roles: [
				{
					role: "Software Engineer I",
					period: "Aug 2026 – Present",
					duration: "Full-time",
					current: true,
					summary:
						"Full-stack development on internal tools, continuing with the same team following a 6-month attachment internship.",
					highlights: [
						"Building and maintaining full-stack applications for internal tools across frontend UI and backend APIs.",
						"Partnering with product, design, and engineering peers through iterative Agile sprints.",
					],
				},
				{
					role: "Software Engineer Program (SEP) Attachment Intern",
					period: "Feb 2026 – Jul 2026",
					duration: "6 mos",
					summary:
						"Six-month internship (Feb 2 – Jul 31, 2026) building full-stack applications for internal tools on the same team.",
					highlights: [
						"Developed end-to-end features across web interfaces and backend services for internal tooling.",
						"Collaborated with full-time engineers to ship reliable, maintainable production workflows.",
					],
				},
				{
					role: "Software Engineer Program (SEP) Summer Intern",
					period: "Jun 2025 – Aug 2025",
					duration: "3 mos",
					summary:
						"Contributed to the design and development of an AI/ML project in Python for the Deposits team within a cross-functional Agile Scrum team.",
					highlights: [
						"Worked with interns and full-time engineers to design and ship a Python AI/ML workflow for Deposits.",
						"Delivered iteratively inside an Agile Scrum environment with regular reviews and collaboration.",
					],
				},
			],
		},
		{
			company: "CoderOne",
			location: "Remote",
			roles: [
				{
					role: "Web Development Intern",
					period: "Jul 2024 – Aug 2024",
					duration: "2 mos",
					summary:
						"Collaborated with engineers on Node.js, React, Express.js, and MongoDB to build a Feedback Collection System and an Online Learning Platform.",
					highlights: [
						"Implemented full-stack REST APIs and interactive React interfaces across two web platforms.",
						"Worked closely with mentors on maintainable schemas, API design, and responsive UI.",
					],
				},
			],
		},
	] satisfies ExperienceGroup[],
	highlights: [
		{
			label: "GATE DA 2026",
			value: "AIR 72",
			detail: "GATE Score 836 in Data Science & AI (prev. AIR 161 in 2025)",
		},
		{
			label: "LeetCode",
			value: "2301 · Guardian",
			detail: "Top ~0.5% contest rating (gjaynir0508)",
			url: "https://leetcode.com/u/gjaynir0508/",
		},
		{
			label: "Open Source",
			value: "Pendulum PR #902",
			detail: "Merged contribution to Python's pendulum library",
			url: "https://github.com/python-pendulum/pendulum/pull/902",
		},
		{
			label: "Competitive",
			value: "Specialist · 3★",
			detail: "Codeforces peak 1547 · CodeChef highest 1773",
			url: "https://codeforces.com/profile/gjaynir0508",
		},
	] satisfies HighlightItem[],
	skills: [
		{
			category: "Languages",
			items: ["Python", "TypeScript", "JavaScript", "Java", "C", "C++", "SQL", "NoSQL", "RegEx"],
		},
		{
			category: "Frameworks & Tools",
			items: [
				"React",
				"Next.js",
				"Astro",
				"Node.js",
				"Express.js",
				"MongoDB",
				"PostgreSQL",
				"Kafka",
				"React Native",
				"TensorFlow",
				"Figma",
			],
		},
		{
			category: "Domains",
			items: ["Full-Stack Development", "Machine Learning", "UI/UX Design", "Cloud Computing"],
		},
	] satisfies SkillGroup[],
	education: [
		{
			institution: "Chaitanya Bharathi Institute of Technology (CBIT)",
			degree: "B.E. — Artificial Intelligence & Data Science",
			location: "Hyderabad",
			period: "Oct 2022 – Apr 2026",
			score: "CGPA 9.65",
		},
	] satisfies EducationItem[],
	certifications: [
		{
			name: "MongoDB Associate Developer Certification",
			url: undefined as string | undefined,
		},
		{
			name: "HackerRank Certifications",
			url: undefined as string | undefined,
		},
		{
			name: "View all certifications on LinkedIn",
			url: "https://www.linkedin.com/in/jayanth-gudimella/details/certifications/",
		},
	],
	community: [
		{
			organization: "CBIT Open-Source Community",
			role: "General Secretary",
		},
		{
			organization: "Google Developer Student Club, CBIT",
			role: "Member",
		},
		{
			organization: "Ramanujan Mathematics Club",
			role: "Content Team Member",
		},
	],
};

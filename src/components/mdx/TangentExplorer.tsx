import React, { useMemo, useState } from "react";

function f(x: number) {
	return Math.sin(x) + 0.25 * x;
}

function df(x: number) {
	return Math.cos(x) + 0.25;
}

export function TangentExplorer() {
	const [x0, setX0] = useState(1.1);

	const width = 640;
	const height = 280;
	const padX = 40;
	const padY = 28;
	const xMin = -3.2;
	const xMax = 4.2;
	const yMin = -1.8;
	const yMax = 2.4;

	const toSvgX = (x: number) => padX + ((x - xMin) / (xMax - xMin)) * (width - padX * 2);
	const toSvgY = (y: number) => height - padY - ((y - yMin) / (yMax - yMin)) * (height - padY * 2);

	const curvePath = useMemo(() => {
		const pts: string[] = [];
		const steps = 160;
		for (let i = 0; i <= steps; i++) {
			const x = xMin + (i / steps) * (xMax - xMin);
			const y = f(x);
			pts.push(`${i === 0 ? "M" : "L"}${toSvgX(x).toFixed(2)},${toSvgY(y).toFixed(2)}`);
		}
		return pts.join(" ");
	}, []);

	const y0 = f(x0);
	const slope = df(x0);
	const tx1 = x0 - 1.35;
	const tx2 = x0 + 1.35;
	const ty1 = y0 + slope * (tx1 - x0);
	const ty2 = y0 + slope * (tx2 - x0);

	return (
		<figure className="not-prose my-8 rounded-lg border border-border bg-surface-elevated p-5 sm:p-6">
			<div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
				<div>
					<p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
						Interactive MDX Demo
					</p>
					<p className="font-serif text-lg text-foreground">
						Local linearity of <em>f(x) = sin(x) + 0.25x</em>
					</p>
				</div>
				<div className="flex gap-4 font-mono text-xs text-muted-foreground">
					<span>
						x<sub>0</sub> = <strong className="text-foreground">{x0.toFixed(2)}</strong>
					</span>
					<span>
						f&prime;(x<sub>0</sub>) = <strong className="text-brand">{slope.toFixed(2)}</strong>
					</span>
				</div>
			</div>

			<div className="overflow-x-auto">
				<svg
					viewBox={`0 0 ${width} ${height}`}
					className="h-auto w-full min-w-[320px] select-none"
					role="img"
					aria-label={`Plot of f(x) = sin(x) + 0.25x with tangent line at x = ${x0.toFixed(2)} having slope ${slope.toFixed(2)}`}
				>
					{/* Axes */}
					<line
						x1={padX}
						y1={toSvgY(0)}
						x2={width - padX}
						y2={toSvgY(0)}
						stroke="var(--border-strong)"
						strokeWidth="1"
					/>
					<line
						x1={toSvgX(0)}
						y1={padY}
						x2={toSvgX(0)}
						y2={height - padY}
						stroke="var(--border-strong)"
						strokeWidth="1"
					/>

					{/* Drop guide */}
					<line
						x1={toSvgX(x0)}
						y1={toSvgY(0)}
						x2={toSvgX(x0)}
						y2={toSvgY(y0)}
						stroke="var(--muted-foreground)"
						strokeWidth="1"
						strokeDasharray="3 4"
						opacity="0.55"
					/>

					{/* Function curve */}
					<path
						d={curvePath}
						fill="none"
						stroke="var(--foreground)"
						strokeWidth="2"
						strokeLinecap="round"
					/>

					{/* Tangent line */}
					<line
						x1={toSvgX(tx1)}
						y1={toSvgY(ty1)}
						x2={toSvgX(tx2)}
						y2={toSvgY(ty2)}
						stroke="var(--brand)"
						strokeWidth="2"
						strokeDasharray="6 4"
					/>

					{/* Tangent point */}
					<circle
						cx={toSvgX(x0)}
						cy={toSvgY(y0)}
						r="5.5"
						fill="var(--brand)"
						stroke="var(--surface-elevated)"
						strokeWidth="2"
					/>
				</svg>
			</div>

			<div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
				<label
					htmlFor="tangent-slider"
					className="shrink-0 font-mono text-xs text-muted-foreground"
				>
					Move x<sub>0</sub>
				</label>
				<input
					id="tangent-slider"
					type="range"
					min={-2.6}
					max={3.6}
					step={0.05}
					value={x0}
					onChange={(e) => setX0(parseFloat(e.target.value))}
					className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-border accent-[var(--brand)]"
				/>
			</div>
			<figcaption className="mt-3 text-xs text-muted-foreground">
				Drag the slider to inspect the instantaneous slope — the exact idea behind gradient descent
				steps in machine learning.
			</figcaption>
		</figure>
	);
}

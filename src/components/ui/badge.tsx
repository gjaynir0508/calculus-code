import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
	"inline-flex w-fit shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/35 [&>svg]:pointer-events-none [&>svg]:size-3",
	{
		variants: {
			variant: {
				default:
					"border-transparent bg-primary text-primary-foreground shadow-xs [a&]:hover:bg-primary/90",
				secondary:
					"border-border bg-secondary text-secondary-foreground shadow-xs [a&]:hover:bg-secondary/80",
				outline:
					"border-border-strong bg-surface-elevated text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
				brand:
					"border-brand/25 bg-brand-soft text-brand shadow-xs [a&]:hover:border-brand/50",
			},
		},
		defaultVariants: {
			variant: "secondary",
		},
	},
);

export interface BadgeProps
	extends React.HTMLAttributes<HTMLSpanElement>,
		VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
	return (
		<span
			data-slot="badge"
			className={cn(badgeVariants({ variant, className }))}
			{...props}
		/>
	);
}

export { Badge, badgeVariants };

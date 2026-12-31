import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
	"inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/35 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
	{
		variants: {
			variant: {
				default:
					"bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 active:scale-[0.99]",
				brand:
					"bg-brand text-primary-foreground dark:text-background shadow-xs hover:opacity-90 active:scale-[0.99]",
				outline:
					"border border-border-strong bg-surface-elevated text-foreground shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-card/80 dark:hover:bg-accent",
				secondary:
					"border border-border bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
				ghost:
					"text-muted-foreground hover:bg-accent hover:text-accent-foreground",
				link: "text-brand underline-offset-4 hover:underline",
			},
			size: {
				default: "h-9 px-4 py-2",
				sm: "h-8 gap-1.5 rounded-md px-3 text-xs",
				lg: "h-10 rounded-md px-6 text-sm",
				icon: "size-8",
				"icon-sm": "size-7",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
);

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {}

function Button({ className, variant, size, ...props }: ButtonProps) {
	return (
		<button
			data-slot="button"
			className={cn(buttonVariants({ variant, size, className }))}
			{...props}
		/>
	);
}

export { Button, buttonVariants };

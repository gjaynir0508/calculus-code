import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const alertVariants = cva(
	"relative w-full rounded-r-md border border-border border-l-2 px-5 py-4 text-sm leading-relaxed",
	{
		variants: {
			variant: {
				default: "border-l-brand/60 bg-brand-soft/60 text-foreground",
				tip: "border-l-border-strong bg-surface text-foreground",
				warning:
					"border-l-amber-600/60 bg-amber-50/70 text-foreground dark:bg-amber-950/25",
				destructive:
					"border-l-destructive/70 bg-destructive/10 text-destructive",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	},
);

function Alert({
	className,
	variant,
	...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
	return (
		<div
			data-slot="alert"
			role="alert"
			className={cn(alertVariants({ variant }), className)}
			{...props}
		/>
	);
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="alert-title"
			className={cn(
				"mb-1.5 font-mono text-xs font-medium uppercase tracking-wider text-brand",
				className,
			)}
			{...props}
		/>
	);
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="alert-description"
			className={cn("text-foreground/90 [&_p]:m-0 [&_p+p]:mt-2", className)}
			{...props}
		/>
	);
}

export { Alert, AlertTitle, AlertDescription, alertVariants };

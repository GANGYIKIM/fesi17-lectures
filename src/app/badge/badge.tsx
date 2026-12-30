import { cn } from "@/lib/cn";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva("rounded-full px-3 py-1", {
  variants: {
    variant: {
      primary: "bg-primary text-on-primary",
      secondary: "bg-secondary text-on-secondary",
      destructive: "bg-destructive text-on-destructive",
      outline: "border border-border",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

export function Badge({ variant, className, children }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)}>
      {children}
    </span>
  );
}

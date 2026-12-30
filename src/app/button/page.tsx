const buttonVariants = {
  primary: "bg-primary text-on-primary hover:opacity-40",
  secondary: "bg-secondary text-on-secondary hover:opacity-80",
  destructive: "bg-destructive text-on-destructive hover:opacity-80",
  outline: "border border-border text-gray-900 hover:bg-muted",
  ghost: "hover:bg-muted",
};

type ButtonProps = React.ComponentProps<"button"> & {
  variant?: keyof typeof buttonVariants;
};

const Button = ({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) => {
  return (
    <button
      className={`rounded-md px-4 py-2 ${buttonVariants[variant]} ${className}`}
      {...props}
    />
  );
};

export default function ButtonPage() {
  return (
    <main className="flex h-screen items-center justify-center gap-3">
      <Button type="button">Default</Button>
      <Button type="button" variant="secondary">
        Secondary
      </Button>
      <Button type="button" variant="destructive">
        Destructive
      </Button>
      <Button type="button" variant="outline">
        Outline
      </Button>
      <Button type="button" variant="ghost">
        Ghost
      </Button>
    </main>
  );
}

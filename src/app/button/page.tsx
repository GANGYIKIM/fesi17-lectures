export default function ButtonPage() {
  return (
    <main className="flex h-screen items-center justify-center gap-3">
      <button
        type="button"
        className="rounded-md bg-primary px-4 py-2 text-primary-foreground hover:opacity-90"
      >
        Default
      </button>
      <button
        type="button"
        className="rounded-md bg-secondary px-4 py-2 text-secondary-foreground hover:opacity-90"
      >
        Secondary
      </button>
      <button
        type="button"
        className="rounded-md bg-destructive px-4 py-2 text-destructive-foreground hover:opacity-90"
      >
        Destructive
      </button>
      <button
        type="button"
        className="rounded-md border border-border px-4 py-2 hover:bg-muted"
      >
        Outline
      </button>
      <button type="button" className="rounded-md px-4 py-2 hover:bg-muted">
        Ghost
      </button>
    </main>
  );
}

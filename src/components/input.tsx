export function Input(props: React.ComponentProps<"input">) {
  return (
    <input
      className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900"
      {...props}
    />
  );
}

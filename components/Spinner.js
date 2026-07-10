// A centered spinner, used while we are still asking the backend "who am I?".
export default function Spinner({ label = "Loading" }) {
  return (
    <div
      role="status"
      aria-label={label}
      className="flex min-h-[60vh] items-center justify-center"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      <span className="sr-only">{label}</span>
    </div>
  );
}

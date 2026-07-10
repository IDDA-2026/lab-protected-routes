import Link from "next/link";

// Shown to a user who IS logged in but does not hold the required role.
// They are not sent to /login: logging in again would not help them.
export default function AccessDenied({ requiredRole }) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-5xl items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
          <span aria-hidden="true" className="text-2xl">
            🔒
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold text-slate-900">Access denied</h1>
        <p className="mt-2 text-sm text-slate-600">
          This page is restricted to{" "}
          <span className="font-medium text-slate-900">
            {requiredRole ?? "authorised"}
          </span>{" "}
          accounts. Your account does not have that role.
        </p>

        <Link
          href="/posts"
          className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 font-medium text-white
                     transition-colors hover:bg-indigo-700"
        >
          Back to posts
        </Link>
      </div>
    </div>
  );
}

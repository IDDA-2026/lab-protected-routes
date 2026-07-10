"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function NavLink({ href, children }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`transition-colors hover:text-indigo-600 ${
        isActive ? "font-medium text-indigo-600" : "text-slate-600"
      }`}
    >
      {children}
    </Link>
  );
}

export default function NavBar() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  // Only clear the session. We deliberately do not navigate here: if the current
  // page is protected, ProtectedRoute already reacts to the user going away and
  // sends them to /login. Redirecting from both places raced, and the loser's
  // destination won at random. On a public page like "/" there is nothing to
  // flee from, so staying put is the right outcome.
  async function handleSignOut() {
    setSigningOut(true);
    try {
      await logout();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold text-indigo-600">
          PostHub
        </Link>

        <div className="flex items-center gap-4 text-sm">
          {/* While GET /me is in flight we know nothing yet. Rendering "Login"
              here would flash a login button at users who are in fact signed in. */}
          {loading ? (
            <div
              aria-hidden="true"
              className="h-9 w-24 animate-pulse rounded-lg bg-slate-100"
            />
          ) : isAuthenticated ? (
            <>
              <NavLink href="/posts">Posts</NavLink>
              {user.role === "ADMIN" && <NavLink href="/admin">Admin</NavLink>}

              <span className="flex items-center gap-2 border-l border-slate-200 pl-4">
                <span className="font-medium text-slate-900">{user.name}</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                  {user.role}
                </span>
              </span>

              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700
                           transition-colors hover:bg-slate-50 disabled:opacity-60"
              >
                {signingOut ? "Signing out..." : "Sign Out"}
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white
                         transition-colors hover:bg-indigo-700"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

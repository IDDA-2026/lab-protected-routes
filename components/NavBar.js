"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

function linkClass(pathname, href) {
  const isActive = pathname === href;
  return isActive
    ? "font-medium text-indigo-600"
    : "text-slate-600 transition-colors hover:text-indigo-600";
}

export default function NavBar() {
  const { user, isAuthenticated, logout, loading } = useAuth();
  const pathname = usePathname();
  const [signingOut, setSigningOut] = useState(false);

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
          <Link href="/posts" className={linkClass(pathname, "/posts")}>
            Posts
          </Link>
          <Link href="/admin" className={linkClass(pathname, "/admin")}>
            Admin
          </Link>

          {loading ? (
            <span className="h-8 w-20 animate-pulse rounded-lg bg-slate-100" />
          ) : isAuthenticated ? (
            <>
              <span className="text-slate-600">
                {user.name}{" "}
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

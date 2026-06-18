"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function NavBar() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const pathname = usePathname();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const isActive = (path) => pathname === path;

  async function handleSignOut() {
    setIsSigningOut(true);
    await logout();
    setIsSigningOut(false);
  }

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold text-indigo-600">
          PostHub
        </Link>

        <div className="flex items-center gap-6 text-sm">
          {isAuthenticated && (
            <div className="flex items-center gap-4">
              <Link
                href="/posts"
                className={`transition-colors hover:text-indigo-600 ${
                  isActive("/posts") ? "font-semibold text-indigo-600" : "text-slate-600"
                }`}
              >
                Posts
              </Link>
              {user?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className={`transition-colors hover:text-indigo-600 ${
                    isActive("/admin") ? "font-semibold text-indigo-600" : "text-slate-600"
                  }`}
                >
                  Admin
                </Link>
              )}
            </div>
          )}

          {loading ? (
            <div className="h-9 w-20 animate-pulse rounded-lg bg-slate-100" />
          ) : isAuthenticated ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end sm:flex-row sm:items-center sm:gap-2">
                <span className="font-medium text-slate-700">{user.name}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold border ${
                    user.role === "ADMIN"
                      ? "bg-red-50 text-red-600 border-red-200"
                      : "bg-slate-50 text-slate-600 border-slate-200"
                  }`}
                >
                  {user.role}
                </span>
              </div>
              <button
                onClick={handleSignOut}
                disabled={isSigningOut}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
              >
                {isSigningOut ? "Signing out..." : "Sign Out"}
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition-colors hover:bg-indigo-700"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

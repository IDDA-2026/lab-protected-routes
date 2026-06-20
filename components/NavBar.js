"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function NavBar() {
  const { user, isAuthenticated, loading, logout } = useAuth();

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold text-indigo-600">
          PostHub
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <Link
            href="/posts"
            className="text-slate-600 transition-colors hover:text-indigo-600"
          >
            Posts
          </Link>

          <Link
            href="/admin"
            className="text-slate-600 transition-colors hover:text-indigo-600"
          >
            Admin
          </Link>

          {!loading &&
            (isAuthenticated ? (
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-medium text-slate-800">{user.name}</p>

                  <p className="text-xs font-semibold text-indigo-600">
                    {user.role}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={logout}
                  className="rounded-lg border border-slate-300 px-4 py-2
                             font-medium text-slate-700 transition-colors
                             hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="rounded-lg bg-indigo-600 px-4 py-2 font-medium
                           text-white transition-colors hover:bg-indigo-700"
              >
                Login
              </Link>
            ))}
        </div>
      </div>
    </nav>
  );
}
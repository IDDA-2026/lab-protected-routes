"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function NavBar() {
  const { isAuthenticated, user, logout } = useAuth();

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

          {!isAuthenticated ? (
            <Link
              href="/login"
              className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition-colors hover:bg-indigo-700"
            >
              Login
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <div className="text-sm text-slate-700">
                <div className="font-medium">{user?.name}</div>
                <div className="text-xs text-slate-500">{user?.role}</div>
              </div>
              <button
                onClick={() => logout()}
                className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

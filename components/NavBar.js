"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function NavBar() {
  const { user, isAuthenticated, logout } = useAuth();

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
          
          {}
          {user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className="text-amber-600 font-medium transition-colors hover:text-amber-700"
            >
              Admin Panel
            </Link>
          )}

          {}
          {isAuthenticated ? (
            <div className="flex items-center gap-4 border-l border-slate-200 pl-4">
              <span className="text-slate-700 font-medium">
                {user?.name} <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full ml-1">{user?.role}</span>
              </span>
              <button
                onClick={logout}
                className="rounded-lg bg-red-50 px-4 py-2 font-medium text-red-600 transition-colors hover:bg-red-100"
              >
                Sign Out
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
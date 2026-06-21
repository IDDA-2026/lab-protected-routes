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

        <div className="flex items-center gap-6 text-sm">
          {isAuthenticated && (
            <>
              <Link
                href="/posts"
                className="text-slate-600 transition-colors hover:text-indigo-600 font-medium"
              >
                Posts
              </Link>
              
              {user?.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="text-slate-600 transition-colors hover:text-indigo-600 font-medium"
                >
                  Admin
                </Link>
              )}
            </>
          )}

          {isAuthenticated ? (
            <div className="flex items-center gap-4 border-l border-slate-200 pl-4">
              <div className="text-right">
                <p className="font-semibold text-slate-900 leading-tight">{user?.name}</p>
                <p className="text-xs text-slate-400 capitalize">{user?.role?.toLowerCase()}</p>
              </div>
              <button
                onClick={logout}
                className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-600 transition-colors hover:bg-slate-50"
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
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function navLinkClass(pathname, href) {
  const isActive = pathname === href;
  return isActive
    ? "font-medium text-indigo-600"
    : "text-slate-600 transition-colors hover:text-indigo-600";
}

export default function NavBar() {
  const pathname = usePathname();
  const { user, isAuthenticated, loading, loggingOut, logout } = useAuth();

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold text-indigo-600">
          PostHub
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <Link href="/posts" className={navLinkClass(pathname, "/posts")}>
            Posts
          </Link>
          <Link href="/admin" className={navLinkClass(pathname, "/admin")}>
            Admin
          </Link>

          {loading ? (
            <div className="h-8 w-28 animate-pulse rounded-lg bg-slate-100" />
          ) : isAuthenticated && user ? (
            <>
              <span className="text-slate-600">
                {user.name}
                <span className="ml-1 rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-800">
                  {user.role}
                </span>
              </span>
              <button
                onClick={logout}
                disabled={loggingOut}
                className="font-medium text-red-500 transition-colors hover:text-red-700 disabled:opacity-60"
              >
                {loggingOut ? "Signing out..." : "Sign Out"}
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className={`rounded-lg px-4 py-2 font-medium text-white transition-colors hover:bg-indigo-700 ${
                pathname === "/login" ? "bg-indigo-700" : "bg-indigo-600"
              }`}
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const { user, isAuthenticated, logout } = useAuth();
  const pathname = usePathname();

  const getLinkClass = (path) => {
    const base = "transition-colors text-sm font-medium";
    if (pathname === path) {
      return `${base} text-indigo-600 font-semibold`;
    }
    return `${base} text-slate-600 hover:text-indigo-600`;
  };

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold text-indigo-600 flex items-center gap-2">
          <svg className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11l5 5m0 0l-5 5m5-5H6" />
          </svg>
          PostHub
        </Link>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <Link href="/posts" className={getLinkClass("/posts")}>
              Posts
            </Link>
            <Link href="/admin" className={getLinkClass("/admin")}>
              Admin
            </Link>
          </div>

          <div className="h-4 w-px bg-slate-200" />

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-medium text-slate-800">{user.name}</span>
                  <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-600 border border-indigo-100">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="rounded-lg border border-slate-200 px-3.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-200"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}


"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function LoadingSpinner() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
    </div>
  );
}

function AccessDenied() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="rounded-2xl border border-red-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase text-red-600">
          Access Denied
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          You do not have permission to view this page.
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          This area is only available to admins. Sign in with an admin account
          if you need access to the back office.
        </p>
      </div>
    </div>
  );
}

export default function ProtectedRoute({ children, requiredRole }) {
  const { loading, isAuthenticated, user } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (loading || isAuthenticated) return;

    router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
  }, [isAuthenticated, loading, pathname, router]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return null;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <AccessDenied />;
  }

  return children;
}

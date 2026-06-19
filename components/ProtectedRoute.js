"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Əgər auth yoxlanışı bitibsə və istifadəçi daxil olmayıbsa, /login səhifəsinə yönləndir
    if (!loading && !isAuthenticated) {
      router.push("/login");
    }
  }, [loading, isAuthenticated, router]);

  // Backend-dən cavab gələnə qədər (yüklənmə vaxtı) spinner göstərilir
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  // Əgər istifadəçi giriş etməyibsə, heç nə render etmə (yönləndirməni gözlə)
  if (!isAuthenticated) {
    return null;
  }

  // Əgər xüsusi bir rol tələb olunursa (məsələn ADMIN) və istifadəçinin rolu buna uyğun deyilsə, "Access Denied" göstər
  if (requiredRole && user?.role !== requiredRole) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">Access Denied</h1>
        <p className="mt-2 text-slate-600">
          You do not have permission to view this page. This area is restricted to {requiredRole}s only.
        </p>
      </div>
    );
  }

  // Hər şey qaydasındadırsa, səhifənin özünü göstər
  return <>{children}</>;
}
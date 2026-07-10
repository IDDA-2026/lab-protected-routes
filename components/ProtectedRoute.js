"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import AccessDenied from "@/components/AccessDenied";
import Spinner from "@/components/Spinner";

/**
 * Wraps a page so only the right people ever render it.
 *
 *   <ProtectedRoute>                        must be logged in
 *   <ProtectedRoute requiredRole="ADMIN">   must be logged in AND be an ADMIN
 *
 * Three states, in this order:
 *
 *   loading           -> spinner. The provider is still asking GET /me, so we do
 *                        not yet know whether there is a session. Redirecting now
 *                        would kick out users who ARE logged in.
 *   not authenticated -> null, while the effect below navigates to /login. The
 *                        redirect happens in an effect (after paint), so we must
 *                        render *something*, and it must not be the protected
 *                        content. null means no flash.
 *   wrong role        -> AccessDenied, not a redirect. They are already logged
 *                        in; sending them to /login would just loop them back.
 *
 * This is UI gating, not security. It decides what to draw, not what a person can
 * reach. The backend still has to reject the request, because anyone can edit
 * their own JavaScript.
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const { user, isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading || isAuthenticated) return;

    // Remember where they were headed so /login can send them back.
    const redirect = encodeURIComponent(pathname);
    // replace(), not push(): a protected page they were never allowed to see
    // should not sit in the history stack waiting for the back button.
    router.replace(`/login?redirect=${redirect}`);
  }, [loading, isAuthenticated, pathname, router]);

  if (loading) return <Spinner label="Checking your session" />;

  if (!isAuthenticated) return null;

  if (requiredRole && user.role !== requiredRole) {
    return <AccessDenied requiredRole={requiredRole} />;
  }

  return children;
}

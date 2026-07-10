import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";
import Spinner from "@/components/Spinner";

export const metadata = {
  title: "Sign in — PostHub",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      {/* LoginForm reads ?redirect= with useSearchParams(), which opts this
          subtree out of prerendering. Without a Suspense boundary `next build`
          fails: "Missing Suspense boundary with useSearchParams". */}
      <Suspense fallback={<Spinner label="Loading sign in" />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}

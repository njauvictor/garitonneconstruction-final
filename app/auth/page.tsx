import { Suspense } from "react";
import AuthForm from "@/components/auth-form";

export const metadata = {
  title: "Sign in | Garitonne Construction",
  robots: { index: false, follow: false },
};

export default function AuthPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <Suspense
        fallback={
          <div className="h-96 w-full max-w-sm animate-pulse rounded-2xl bg-zinc-900" />
        }
      >
        <AuthForm />
      </Suspense>
    </div>
  );
}

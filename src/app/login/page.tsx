import { Suspense } from "react";
import { LoginForm } from "./ui";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex max-w-md flex-col gap-6 px-4 py-12">
          <div className="rounded-2xl border bg-white p-6">Loading…</div>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}


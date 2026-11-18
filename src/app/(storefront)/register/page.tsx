import { Suspense } from "react";

import AuthForm from "@/features/account/components/AuthForm";
import type { AuthMethods } from "@/features/account/types/auth-api.types";
import { serverApi } from "@/lib/api/server";

/**
 * Renders a loading placeholder while authentication methods
 * are being retrieved from the backend.
 *
 * @returns Registration form loading state.
 */
function RegisterFallback() {
  return (
    <div className="mx-auto w-full max-w-md animate-pulse">
      <div className="mb-6 h-8 w-40 rounded-lg bg-gray-200" />

      <div className="rounded-2xl border border-[#eae9e3] bg-white p-7">
        <div className="mb-6 h-12 rounded-xl bg-gray-100" />
        <div className="mb-4 h-12 rounded-xl bg-gray-100" />
        <div className="h-12 rounded-xl bg-gray-100" />
      </div>
    </div>
  );
}

/**
 * Fetches authentication methods and renders the registration form.
 *
 * This component is intentionally asynchronous and is rendered
 * inside a Suspense boundary.
 *
 * @returns Customer registration form.
 */
async function RegisterContent() {
  const methods = await serverApi<AuthMethods>("/auth/methods");

  return <AuthForm mode="register" methods={methods} />;
}

/**
 * Renders the customer registration page.
 *
 * Suspense allows the page shell and loading placeholder to render
 * while the authentication configuration is being fetched.
 *
 * @returns Customer registration page.
 */
export default function RegisterPage() {
  return (
    <main className="min-h-[70vh] bg-[#fffefb] px-4 py-12 sm:py-16">
      <Suspense fallback={<RegisterFallback />}>
        <RegisterContent />
      </Suspense>
    </main>
  );
}

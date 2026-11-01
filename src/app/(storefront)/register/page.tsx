import AuthForm from "@/features/account/components/AuthForm";

export default function RegisterPage() {
  return (
    <main className="min-h-[70vh] bg-[#fffefb] px-4 py-12 sm:py-16">
      <AuthForm
        mode="register"
        enabledMethods={["password", "otp", "google"]}
        googleAuthUrl={`${process.env.NEXT_PUBLIC_API_URL}/auth/google`}
      />
    </main>
  );
}

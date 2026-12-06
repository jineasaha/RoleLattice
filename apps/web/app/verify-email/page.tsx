import { AuthForm } from "../../components/auth-form";
import { AuthShell } from "../../components/auth-shell";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  return (
    <AuthShell
      eyebrow="One quick check"
      title="Verify your email"
      description="Confirm this email address before signing in to your private workspace."
    >
      <AuthForm mode="verify-email" token={token} />
    </AuthShell>
  );
}

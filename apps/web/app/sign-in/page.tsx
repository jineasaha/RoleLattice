import { AuthForm } from "../../components/auth-form";
import { AuthShell } from "../../components/auth-shell";
import { safeNext } from "../../lib/auth";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign in to your space"
      description="Pick up where your career search left off."
    >
      <AuthForm mode="sign-in" next={safeNext(next)} />
    </AuthShell>
  );
}

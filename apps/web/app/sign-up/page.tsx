import { AuthForm } from "../../components/auth-form";
import { AuthShell } from "../../components/auth-shell";

export default function SignUpPage() {
  return (
    <AuthShell
      eyebrow="Start with clarity"
      title="Create your account"
      description="A personal workspace for discovering roles that align with your skills and goals."
    >
      <AuthForm mode="sign-up" />
    </AuthShell>
  );
}

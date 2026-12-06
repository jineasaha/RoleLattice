import { AuthForm } from "../../components/auth-form";
import { AuthShell } from "../../components/auth-shell";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Reset your password"
      description="Enter your account email and we’ll send you a link. For privacy, the response is the same whether an account exists or not."
    >
      <AuthForm mode="forgot-password" />
    </AuthShell>
  );
}

import nodemailer from "nodemailer";

export interface AuthMailer {
  sendVerification(email: string, url: string): Promise<void>;
  sendReset(email: string, url: string): Promise<void>;
}

export function createAuthMailer(config: {
  SMTP_HOST: string;
  SMTP_PORT: number;
  SMTP_SECURE: boolean;
  EMAIL_FROM: string;
  NODE_ENV: string;
}): AuthMailer {
  const transport = nodemailer.createTransport({
    host: config.SMTP_HOST,
    port: config.SMTP_PORT,
    secure: config.SMTP_SECURE,
    requireTLS: config.NODE_ENV === "production" && !config.SMTP_SECURE,
  });
  return {
    async sendVerification(email, url) {
      await transport.sendMail({
        from: config.EMAIL_FROM,
        to: email,
        subject: "Verify your RoleLattice email",
        text: `Open this link to verify your email. It expires in 30 minutes:\n\n${url}\n\nIf you did not create an account, ignore this message.`,
      });
    },
    async sendReset(email, url) {
      await transport.sendMail({
        from: config.EMAIL_FROM,
        to: email,
        subject: "Reset your RoleLattice password",
        text: `Open this link to reset your password. It expires in 20 minutes:\n\n${url}\n\nIf you did not request this, ignore this message.`,
      });
    },
  };
}

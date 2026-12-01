
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

async function forgotPasswordEmail(
  email: string,
  resetUrl: string
) {
  const { data, error } = await resend.emails.send({
    from: 'Acme <onboarding@resend.dev>',
    to: [email],
    subject: "Reset Your Password",

    html: `
      <div style="font-family: Arial, sans-serif;">
        <h2>Password Reset Request</h2>
        <p>
          We received a request to reset your password.
        </p>
        <p>
          Click the button below to reset your password.
        </p>
        <a
          href=#
          style="
            display: inline-block;
            padding: 12px 20px;
            background: #2563eb;
            color: white;
            text-decoration: none;
            border-radius: 5px;
          "
        >
          Reset Password
        </a>

        <p>
          This link expires in 15 minutes.
        </p>

        <p>
          If you did not request a password reset,
          you can ignore this email.
        </p>
      </div>
    `,
  });

  if (error) {
    console.error("Resend error:", error);
    throw new Error("Failed to send password reset email");
  }

  return data;
}

export default forgotPasswordEmail;

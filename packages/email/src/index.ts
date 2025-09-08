import type { CreateEmailOptions } from "resend";
import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);

export type SendEmailProps = Omit<CreateEmailOptions, "from"> & {
  from?: string;
};

export const sendEmail = async ({ from, react, ...rest }: SendEmailProps) => {
  const options: CreateEmailOptions = {
    from: from ?? "no-reply@postmind.app",
    react,
    ...rest,
  };

  return resend.emails.send(options);
};

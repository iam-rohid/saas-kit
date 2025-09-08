import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { magicLink } from "better-auth/plugins";

import { resend } from "@acme/email";
import LogInLink from "@acme/email/templates/login-link";

import { APP_NAME, APP_URL, NOREPLY_EMAIL } from "../../utils/src/constants";
import { baseOptions } from "./config";

export const auth = betterAuth({
  ...baseOptions,
  plugins: [
    ...baseOptions.plugins,
    nextCookies(),
    magicLink({
      sendMagicLink: async ({ email, url }) => {
        // TODO: Send magic link with resend
        if (process.env.NODE_ENV === "development") {
          console.log(`Magic Link for Email: ${email}, Link: ${url}`);
        } else {
          try {
            await resend.emails.send({
              from: NOREPLY_EMAIL,
              to: email,
              subject: `Log in to ${APP_NAME}`,
              react: LogInLink({
                email,
                url,
                appName: APP_NAME,
                baseUrl: APP_URL,
              }),
            });
          } catch (error) {
            console.error("Failed to send magic link email:", error);
            throw new Error("Failed to send magic link email");
          }
        }
      },
    }),
  ],
  socialProviders: {
    google: {
      clientId: process.env.AUTH_GOOGLE_ID ?? "",
      clientSecret: process.env.AUTH_GOOGLE_SECRET ?? "",
    },
    github: {
      clientId: process.env.AUTH_GITHUB_ID ?? "",
      clientSecret: process.env.AUTH_GITHUB_SECRET ?? "",
    },
  },
});

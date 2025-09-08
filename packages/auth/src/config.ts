import type { BetterAuthOptions } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin } from "better-auth/plugins";

import { db } from "@acme/db";
import { accounts, sessions, users, verifications } from "@acme/db/schema";

import { APP_NAME } from "../../utils/src/constants";

const isDevEnv = process.env.NODE_ENV === "development";

export const baseOptions = {
  appName: APP_NAME,
  user: {
    additionalFields: {
      lastWorkspaceId: {
        type: "string",
        required: false,
        defaultValue: null,
        input: false,
      },
    },
  },
  advanced: {
    database: {
      generateId: false,
    },
    ipAddress: {
      ipAddressHeaders: ["x-client-ip", "x-forwarded-for"],
      disableIpTracking: false,
    },
    useSecureCookies: !isDevEnv,
    crossSubDomainCookies: !isDevEnv
      ? {
          enabled: true,
          domain: "postmind.app",
        }
      : undefined,
  },
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google", "github"],
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user: users,
      account: accounts,
      session: sessions,
      verification: verifications,
    },
  }),
  session: {
    // https://www.better-auth.com/docs/guides/optimizing-for-performance#cookie-cache
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // Cache duration in seconds
    },
  },
  plugins: [admin()],
} satisfies BetterAuthOptions;

import type { Metadata } from "next";

import { APP_NAME } from "@acme/utils/constants";

import LogInForm from "./login-form";

export const metadata: Metadata = {
  title: `Sign in to ${APP_NAME}`,
};

export default function Page() {
  return (
    <div className="mx-auto my-auto flex w-full max-w-sm flex-col gap-8 py-8">
      <h2 className="text-center text-xl font-bold">
        Log in to your {APP_NAME} account
      </h2>

      <LogInForm />
    </div>
  );
}

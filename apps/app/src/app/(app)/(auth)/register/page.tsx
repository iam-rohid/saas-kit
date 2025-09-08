import type { Metadata } from "next";

import { APP_NAME } from "@acme/utils/constants";

import RegisterForm from "./register-form";

export const metadata: Metadata = {
  title: `Create your ${APP_NAME} account`,
};

export default function Page() {
  return (
    <div className="mx-auto my-auto flex w-full max-w-sm flex-col gap-8 py-8">
      <h2 className="text-center text-xl font-bold">
        Get started with {APP_NAME}
      </h2>

      <RegisterForm />
    </div>
  );
}

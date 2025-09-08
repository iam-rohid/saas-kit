import type { ReactNode } from "react";
import Link from "next/link";

import { APP_NAME } from "@acme/utils/constants";

import AuthStateProvider from "./auth-state-provider";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <AuthStateProvider>
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center px-4">
          <Link href="/" className="mx-auto text-lg font-bold">
            {APP_NAME}
          </Link>
        </header>
      </div>

      <div className="container mx-auto flex max-w-lg flex-col">{children}</div>

      <div className="flex flex-1 flex-col justify-end">
        <footer className="p-6">
          <p className="text-center text-sm text-muted-foreground">
            By continuing, you agree to {APP_NAME}’s{" "}
            <Link
              href="/privacy"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-muted-foreground hover:text-foreground hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/terms"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-muted-foreground hover:text-foreground hover:underline"
            >
              Terms of Service
            </Link>
          </p>
        </footer>
      </div>
    </AuthStateProvider>
  );
}

import { Suspense } from "react";
import { headers } from "next/headers";
import Link from "next/link";

import { auth } from "@acme/auth";
import { Button } from "@acme/ui/components/button";
import { Skeleton } from "@acme/ui/components/skeleton";
import { APP_NAME } from "@acme/utils/constants";

export default function NavBar() {
  return (
    <header>
      <div className="container mx-auto flex h-16 items-center gap-4 px-4">
        <div className="flex-1">
          <Link href="/" className="text-lg font-semibold">
            {APP_NAME}
          </Link>
        </div>
        <div className="flex items-center justify-end gap-2">
          <Suspense fallback={<Skeleton className="h-9 w-26 rounded-md" />}>
            <AuthButton />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

async function AuthButton() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (session) {
    return (
      <Button asChild>
        <Link href={"/dashboard"}>Dashboard</Link>
      </Button>
    );
  }

  return (
    <>
      <Button asChild variant={"ghost"}>
        <Link href={"/login"}>Log In</Link>
      </Button>
      <Button asChild>
        <Link href={"/register"}>Get Started</Link>
      </Button>
    </>
  );
}

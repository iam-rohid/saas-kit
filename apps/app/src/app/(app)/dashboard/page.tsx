import { headers } from "next/headers";
import { notFound } from "next/navigation";
import SignOut from "@/components/sign-out";

import { auth } from "@acme/auth";

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    notFound();
  }

  return (
    <div>
      <pre>{JSON.stringify(session.user, null, 2)}</pre>
      <SignOut variant="destructive">Sign Out</SignOut>
    </div>
  );
}

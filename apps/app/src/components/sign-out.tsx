"use client";

import type { ComponentProps } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

import { Button } from "@acme/ui/components/button";

export default function SignOutButton({
  onClick,
  ...props
}: ComponentProps<typeof Button>) {
  const router = useRouter();

  const signOut = async () => {
    await authClient.signOut();
    router.push("/");
  };

  return (
    <Button
      {...props}
      onClick={(e) => {
        if (onClick) {
          onClick(e);
        } else {
          void signOut();
        }
      }}
    />
  );
}

"use client";

import { useCallback } from "react";
import ButtonLoader from "@/components/button-loader";
import GithubIcon from "@/components/icons/github-icon";
import GoogleIcon from "@/components/icons/google-icon";
import { authClient } from "@/lib/auth-client";

import { Button } from "@acme/ui/components/button";
import { toast } from "@acme/ui/lib/sonner";

import { useAuthState } from "../auth-state-provider";

export default function OAuthProviders({
  callbackURL = "/dashboard",
}: {
  callbackURL?: string;
}) {
  const { loadingProvider, setLoadingProvider } = useAuthState();

  const handleSignInWithGoogle = useCallback(async () => {
    if (loadingProvider) return;

    setLoadingProvider("google");

    try {
      const res = await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });
      if (res.error) {
        throw new Error(res.error.message);
      }
    } catch (error) {
      toast.error("Failed to sign in with google", {
        description: error instanceof Error ? error.message : String(error),
      });
    } finally {
      setLoadingProvider(null);
    }
  }, [callbackURL, loadingProvider, setLoadingProvider]);

  const handleSignInWithGithub = useCallback(async () => {
    if (loadingProvider) return;

    setLoadingProvider("github");
    try {
      const res = await authClient.signIn.social({
        provider: "github",
        callbackURL,
      });
      if (res.error) {
        throw new Error(res.error.message);
      }
    } catch (error) {
      toast.error("Failed to sign in with github", {
        description: error instanceof Error ? error.message : String(error),
      });
    } finally {
      setLoadingProvider(null);
    }
  }, [callbackURL, loadingProvider, setLoadingProvider]);

  return (
    <div className="grid gap-4">
      <Button
        variant="outline"
        onClick={handleSignInWithGoogle}
        disabled={!!loadingProvider}
      >
        <ButtonLoader loading={loadingProvider === "google"}>
          <GoogleIcon />
        </ButtonLoader>
        Sign in with Google
      </Button>
      <Button
        variant="outline"
        onClick={handleSignInWithGithub}
        disabled={!!loadingProvider}
      >
        <ButtonLoader loading={loadingProvider === "github"}>
          <GithubIcon />
        </ButtonLoader>
        Sign in with Github
      </Button>
    </div>
  );
}

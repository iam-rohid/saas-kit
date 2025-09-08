"use client";

import { useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ButtonLoader from "@/components/button-loader";
import { authClient } from "@/lib/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

import { Button } from "@acme/ui/components/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@acme/ui/components/form";
import { Input } from "@acme/ui/components/input";
import { toast } from "@acme/ui/lib/sonner";

import OAuthProviders from "../_components/oauth-providers";
import { useAuthState } from "../auth-state-provider";

const emailSignInSchema = z.object({
  email: z.string().email(),
});

type EmailSignInFormData = z.infer<typeof emailSignInSchema>;

export default function LogInForm() {
  const { loadingProvider, setLoadingProvider } = useAuthState();
  const searchParams = useSearchParams();

  const callbackURL = searchParams.get("callbackUrl") ?? "/dashboard";

  const form = useForm<EmailSignInFormData>({
    resolver: zodResolver(emailSignInSchema),
    defaultValues: {
      email: "",
    },
  });

  const handleSubmit = useCallback(
    async (data: EmailSignInFormData) => {
      if (loadingProvider) return;

      setLoadingProvider("email");
      const toastId = toast.loading("Sending email");
      try {
        const res = await authClient.signIn.magicLink({
          email: data.email,
          callbackURL,
        });
        if (res.error) {
          throw new Error(res.error.message);
        }
        toast.success("Email sent - check your inbox!", {
          id: toastId,
        });
        form.reset();
      } catch (error) {
        toast.error("Failed to sign in email", {
          description: error instanceof Error ? error.message : String(error),
          id: toastId,
        });
      } finally {
        setLoadingProvider(null);
      }
    },
    [callbackURL, form, loadingProvider, setLoadingProvider],
  );

  return (
    <div className="grid gap-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="grid gap-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email address</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="john@example.com" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={!!loadingProvider}>
            <ButtonLoader loading={loadingProvider === "email"} />
            Continue with Email
          </Button>
        </form>
      </Form>

      <div className="flex items-center gap-4">
        <span className="h-px flex-1 bg-border"></span>
        <span className="text-xs text-muted-foreground">OR</span>
        <span className="h-px flex-1 bg-border"></span>
      </div>

      <OAuthProviders />

      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-medium text-foreground underline"
        >
          Sign Up
        </Link>
      </p>
    </div>
  );
}

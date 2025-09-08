import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";

import { APP_NAME, APP_URL, NOREPLY_EMAIL } from "@acme/utils/constants";

export default function LogInLink({
  url = "http://localhost:3000/api/auth/callback/email?callbackUrl=...",
  email = NOREPLY_EMAIL,
  baseUrl = APP_URL,
  appName = APP_NAME,
}: {
  url: string;
  email: string;
  baseUrl?: string;
  appName?: string;
}) {
  return (
    <Html>
      <Head>
        <title>Log in to {appName}</title>
      </Head>
      <Tailwind>
        <Body className="mx-auto my-auto bg-white font-sans">
          <Container className="mx-auto my-16 w-[512px] rounded-lg border border-solid border-zinc-200 p-8">
            <Section>
              <Img
                src={`${baseUrl}/images/logo-512.png`}
                alt={`${appName} icon`}
                width={64}
                className="mx-auto mb-4"
              />
            </Section>

            <Section>
              <Text className="text-xl leading-none font-bold">
                Log in to <Link href={baseUrl}>{appName}</Link>
              </Text>
              <Text>
                Click the link below to login to{" "}
                <Link href={baseUrl}>{appName}</Link>
              </Text>
              <Text className="text-center">
                <Link
                  className="rounded-full bg-black px-6 py-3 text-center text-[12px] font-semibold text-white no-underline"
                  href={url}
                >
                  Log In
                </Link>
              </Text>
            </Section>

            <Hr />

            <Section>
              <Text className="text-sm text-zinc-400">
                This email was intended for{" "}
                <Link href={`mailto:${email}`}>{email}</Link>. If you were not
                expecting this email, you can ignore this email.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

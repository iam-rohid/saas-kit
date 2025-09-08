import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";

import { APP_NAME } from "@acme/utils/constants";

export default function WorkspaceInvitation({
  email = "email@example.com",
  url = `http://localhost:3000/api/auth/callback/email?callbackUrl=...`,
  workspaceName = "Acme",
  worksapceUser = "John Doe",
  worksapceUserEmail = "john@example.com",
  baseUrl = "https://postmind.app",
  appName = APP_NAME,
}: {
  email: string;
  url: string;
  workspaceName: string;
  worksapceUser?: string | null;
  worksapceUserEmail?: string | null;
  baseUrl?: string;
  appName?: string;
}) {
  return (
    <Html>
      <Head>
        <title>
          Join "{workspaceName}" on {appName}
        </title>
      </Head>
      <Preview>
        Join "{workspaceName}" on {appName}
      </Preview>
      <Tailwind>
        <Body className="mx-auto my-auto bg-white font-sans">
          <Container className="mx-auto my-16 w-[512px] rounded-lg border border-solid border-zinc-200 p-8">
            <Section>
              <Link href={baseUrl}>
                <Img
                  src={`${baseUrl}/images/logo-512.png`}
                  alt={`${appName} icon`}
                  width={64}
                  className="mx-auto mb-4"
                />
              </Link>
            </Section>

            <Section>
              <Text className="text-xl leading-none font-bold">
                Join "{workspaceName}" on <Link href={baseUrl}>{appName}</Link>
              </Text>

              {worksapceUser && worksapceUserEmail ? (
                <Text>
                  <strong>{worksapceUser}</strong>(
                  <Link href={`mailto:${worksapceUserEmail}`}>
                    {worksapceUserEmail}
                  </Link>
                  ) has invited you to join the <strong>{workspaceName}</strong>{" "}
                  workspace on <Link href={baseUrl}>{appName}</Link>!
                </Text>
              ) : (
                <Text>
                  You have been invited to join the{" "}
                  <strong>{workspaceName}</strong> workspace on{" "}
                  <Link href={baseUrl}>{appName}</Link>!
                </Text>
              )}

              <Text className="text-center">
                <Link
                  className="rounded-full bg-black px-6 py-3 text-center text-[12px] font-semibold text-white no-underline"
                  href={url}
                >
                  Join Project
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

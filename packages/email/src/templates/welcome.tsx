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

const WelcomeEmail = ({
  email = "jhon@example.com",
  appName = "PostMind",
  baseUrl = "http://localhost:3000",
  orgSlug,
}: {
  email: string;
  orgSlug: string;
  appName?: string;
  baseUrl?: string;
}) => {
  return (
    <Html>
      <Head>
        <title>Welcome to {appName} 👋</title>
      </Head>
      <Preview>Welcome to {appName} 👋</Preview>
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
              <Text className="text-center text-xl leading-none font-bold">
                Welcome to {appName}
              </Text>
            </Section>

            <Section>
              <Text>Thanks for signing up!</Text>
              <Text>
                My name is <Link href="https://x.com/rohiddev">Rohid</Link>.
                I&apos;m the founder of <Link href={baseUrl}>{appName}</Link>.
                I&apos;m super excited to have you on board!
              </Text>
            </Section>

            <Section>
              <Text>Here are a few things you can do:</Text>
              <Text className="my-2 pl-2">
                🤖 Create a{" "}
                <Link href={`${baseUrl}/${orgSlug}/new`}>new project</Link> and
                start adding links
              </Text>
              <Text className="my-2 pl-2">
                🐣 Follow us on <Link href={`${baseUrl}/twitter`}>Twitter</Link>
              </Text>
              <Text className="my-2 pl-2">
                ⭐ Star us on <Link href={`${baseUrl}/github`}>GitHub</Link>
              </Text>
              <Text className="my-2 pl-2">
                🚀 Visit our website <Link href={baseUrl}>{appName}</Link>
              </Text>
            </Section>

            <Text>
              Let me know if you have any questions or feedback. I&apos;m always
              happy to help!
            </Text>
            <Text className="text-zinc-400">Rohid from {appName}</Text>
            <Hr />
            <Text className="text-sm text-zinc-400">
              This email was intended for{" "}
              <Link href={`mailto:${email}`}>{email}</Link>. If you were not
              expecting this email, you can ignore this email.
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default WelcomeEmail;

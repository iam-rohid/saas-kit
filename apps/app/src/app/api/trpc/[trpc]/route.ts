import type { NextRequest } from "next/server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";

import { appRouter } from "@acme/api";
import { createTRPCContext } from "@acme/api/trpc";

const handler = async (req: NextRequest) => {
  const response = await fetchRequestHandler({
    endpoint: "/api/trpc/edge",
    router: appRouter,
    req,
    createContext: createTRPCContext,
    onError({ error, path }) {
      console.error(`>>> tRPC Error (edge) on '${path}'`, error);
    },
  });

  return response;
};

export { handler as GET, handler as POST };

import { mergeRouters } from "./trpc";

export const appRouter = mergeRouters({
  users: usersRouter,
});

export type AppRouter = typeof appRouter;

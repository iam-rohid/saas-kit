import { createTRPCRouter, publicProcedure } from "../trpc";

export const usersRouter = createTRPCRouter({
  currentUser: publicProcedure.query(({ ctx }) => ctx.session?.user),
});

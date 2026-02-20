import { initTRPC } from "@trpc/server";
import { z } from "zod";
import { convertPgProcedureToSqlServer } from "@wm/converter";

const t = initTRPC.create();

export const appRouter = t.router({
  health: t.procedure.query(() => {
    return {
      status: "ok",
      ts: new Date().toISOString()
    };
  }),
  convertProcedure: t.procedure
    .input(
      z.object({
        source: z.string().min(1)
      })
    )
    .mutation(({ input }) => {
      return convertPgProcedureToSqlServer(input.source);
    })
});

export type AppRouter = typeof appRouter;

import { createTRPCReact } from "@trpc/react-query";
import type { AppRouter } from "@wm/api-contract";

export const trpc = createTRPCReact<AppRouter>();

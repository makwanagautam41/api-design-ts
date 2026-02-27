import { router } from "./trpc.js";
import { todoRouter } from "./routes/todo/todo.router.js";

export const appRouter = router({
  todos: todoRouter,
});

export type AppRotuer = typeof appRouter;

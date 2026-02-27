import { router, publicProcedure } from "../../trpc.js";
import { z } from "zod";
import { getAllTodosOutputModel, tododModel } from "./models.js";
import { title } from "node:process";
const TODOS = [
    {
        id: "1",
        isCompleted: false,
        title: "Learn tRPC",
        description: "Learn how to use tRPC to build type-safe APIs with TypeScript.",
    },
];
export const todoRouter = router({
    createTodo: publicProcedure
        .meta({
        openapi: {
            method: "POST",
            path: "/create-todo",
            tags: ["Todos"],
            description: "Create a new todo item",
        },
    })
        .input(z.object({
        title: z.string().describe("The title of the new todo"),
        description: z.string().describe("The description of the new todo"),
    }))
        .output(z.object({
        todo: tododModel.describe("The created todo item"),
    }))
        .mutation(({ input }) => {
        const newTodo = {
            id: "234",
            title: input.title,
            description: input.description,
            isCompleted: false,
        };
        TODOS.push(newTodo);
        return {
            todo: newTodo,
        };
    }),
    getAllTodos: publicProcedure
        .meta({
        openapi: {
            method: "GET",
            path: "/todos",
            tags: ["Todos"],
            description: "Get all todo items",
        },
    })
        .input(z.undefined())
        .output(getAllTodosOutputModel)
        .query(() => {
        return { todos: TODOS };
    }),
});
//# sourceMappingURL=todo.router.js.map
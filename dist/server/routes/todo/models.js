import { z } from "zod";
export const tododModel = z.object({
    id: z.string().describe("The unique identifier"),
    title: z.string().describe("The title of the todo item"),
    description: z
        .string()
        .optional()
        .nullable()
        .describe("The description of the todo item"),
    isCompleted: z
        .boolean()
        .describe("Wheather the todo item is completed or not")
        .default(false)
        .optional(),
});
export const getAllTodosOutputModel = z.object({
    todos: z.array(tododModel),
});
//# sourceMappingURL=models.js.map
export declare const appRouter: import("@trpc/server").TRPCBuiltRouter<{
    ctx: {};
    meta: import("trpc-to-openapi").OpenApiMeta;
    errorShape: import("@trpc/server").TRPCDefaultErrorShape;
    transformer: false;
}, import("@trpc/server").TRPCDecorateCreateRouterOptions<{
    todos: import("@trpc/server").TRPCBuiltRouter<{
        ctx: {};
        meta: import("trpc-to-openapi").OpenApiMeta;
        errorShape: import("@trpc/server").TRPCDefaultErrorShape;
        transformer: false;
    }, import("@trpc/server").TRPCDecorateCreateRouterOptions<{
        createTodo: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                title: string;
                description: string;
            };
            output: {
                todo: {
                    id: string;
                    title: string;
                    description?: string | null | undefined;
                    isCompleted?: boolean | undefined;
                };
            };
            meta: import("trpc-to-openapi").OpenApiMeta;
        }>;
        getAllTodos: import("@trpc/server").TRPCQueryProcedure<{
            input: undefined;
            output: {
                todos: {
                    id: string;
                    title: string;
                    description?: string | null | undefined;
                    isCompleted?: boolean | undefined;
                }[];
            };
            meta: import("trpc-to-openapi").OpenApiMeta;
        }>;
    }>>;
}>>;
export type AppRotuer = typeof appRouter;
//# sourceMappingURL=index.d.ts.map
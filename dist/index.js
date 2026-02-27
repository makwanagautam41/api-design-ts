import express from "express";
import * as trpcExpress from "@trpc/server/adapters/express";
import { appRouter } from "./server/index.js";
import { createContext } from "./server/context.js";
import { generateOpenApiDocument, createOpenApiExpressMiddleware, } from "trpc-to-openapi";
import fs from "fs/promises";
const app = express();
app.use(express.json());
const openApiDocument = generateOpenApiDocument(appRouter, {
    baseUrl: "http://localhost:4000/api",
    title: "Todo APIs",
    version: "1.0.0",
});
fs.writeFile("./openapi-specification.json", JSON.stringify(openApiDocument));
app.get("/", (req, res) => {
    res.send("API is working");
});
app.get("/openapi.json", (req, res) => {
    return res.json(openApiDocument);
});
app.use("/api", createOpenApiExpressMiddleware({
    router: appRouter,
    createContext,
}));
app.use("/trpc", trpcExpress.createExpressMiddleware({
    router: appRouter,
    createContext,
}));
app.listen(4000, () => {
    console.log("Server is running on port 4000");
});
//# sourceMappingURL=index.js.map
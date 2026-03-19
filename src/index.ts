import { Elysia } from "elysia";
import { fromTypes, openapi } from "@elysiajs/openapi";
import { routes } from "./modules/route";

export const app = new Elysia({
  cookie: {
    secrets: "my-very-secret-key-change-it-later",
  },
})
  .use(openapi({
    references: fromTypes()
  }))
  .onError(({ code, error, set }) => {
    if (code === "VALIDATION") {
      set.status = 400;
      return {
        status: "error",
        type: "validation",
        message: error.message,
        errors: error.all,
      };
    }
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Unknown error",
    };
  })
  .group("/api/v1", (app) =>
    app
      .derive(({ cookie: { auth } }) => {
        // Automatically parse auth cookie for all sub-routes
        return {
          user: auth.value ? { id: 1, username: "admin", email: "admin@example.com" } : null,
        };
      })
      .use(routes)
  )
  .get("/", () => "Welcome to Elysia API")
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);

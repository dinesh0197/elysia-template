import { Elysia } from "elysia";
import { authController } from "./controller";
import { RegisterSchema, LoginSchema } from "./validator";

export const authRouter = new Elysia({ prefix: "/auth", detail: { tags: ["Auth"] } })
  .post("/login", (context) => authController.login(context), {
    body: LoginSchema,
    detail: { summary: "Authentication", description: "Authentication routes" }
  })
  .post("/register", (context) => authController.register(context), {
    body: RegisterSchema,
    detail: { summary: "Registration", description: "Registration routes" }
  })
  .post("/logout", ({ cookie: { auth } }) => {
    auth.remove();
    return { message: "Logged out" };
  }, {
    detail: { summary: "Logout", description: "Clear authentication cookie" }
  });

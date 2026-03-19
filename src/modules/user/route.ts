import { Elysia } from "elysia";
import { userController } from "./controller";
import { UserSchema, UpdateUserSchema } from "./validator";

export const userRouter = new Elysia({ prefix: "/user", detail: { tags: ["User"] } })
  .get("/profile", (context) => userController.getProfile(context), {
    response: UserSchema,
  })
  .patch("/profile", (context) => userController.updateProfile(context), {
    body: UpdateUserSchema,
  });

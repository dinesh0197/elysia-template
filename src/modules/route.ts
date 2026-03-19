import { Elysia } from "elysia";
import { authRouter } from "./auth/route";
import { userRouter } from "./user/route";

export const routes = new Elysia()
  .use(authRouter)
  .use(userRouter);

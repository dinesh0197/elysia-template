import { t } from "elysia";

export const LoginSchema = t.Object({
  username: t.String(),
  password: t.String(),
});

export const RegisterSchema = t.Object({
  username: t.String(),
  email: t.String({ format: "email" }),
  password: t.String(),
});

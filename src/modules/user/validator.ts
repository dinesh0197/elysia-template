import { t } from "elysia";

export const UserSchema = t.Object({
  id: t.Number(),
  username: t.String(),
  email: t.String({ format: "email" }),
});

export const UpdateUserSchema = t.Partial(t.Omit(UserSchema, ["id"]));

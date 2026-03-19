import { authService } from "./service";

export class AuthController {
  async login({ body, cookie: { auth } }: any) {
    const result = await authService.login(body);
    // Set the auth cookie
    auth.set({
      value: "mock-session-token", // In a real app, this would be a JWT or session ID
      httpOnly: true,
      secure: true, // true if using HTTPS
      sameSite: "lax",
    });
    return result;
  }

  async register({ body, cookie: { auth } }: any) {
    const result = await authService.register(body);
    // Set the auth cookie
    auth.set({
      value: "mock-session-token",
      httpOnly: true,
      secure: true,
      sameSite: "lax",
    });
    return result;
  }
}

export const authController = new AuthController();

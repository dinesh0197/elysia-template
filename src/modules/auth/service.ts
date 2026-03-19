export class AuthService {
  async login(credentials: any) {
    return {
      message: "Login successful",
      token: "fake-jwt-token",
    };
  }

  async register(data: any) {
    return {
      message: "Registration successful",
      user: { id: 1, ...data },
    };
  }
}

export const authService = new AuthService();

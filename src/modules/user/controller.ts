import { userService } from "./service";

export class UserController {
  async getProfile({ user }: any) {
    if (!user) {
      throw new Error("Unauthorized");
    }
    return await userService.getUserProfile();
  }

  async updateProfile({ body }: { body: any }) {
    return await userService.updateProfile(body);
  }
}

export const userController = new UserController();

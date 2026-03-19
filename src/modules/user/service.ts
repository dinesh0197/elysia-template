export class UserService {
  async getUserProfile() {
    return {
      id: 1,
      username: "johndoe",
      email: "john@example.com",
    };
  }

  async updateProfile(data: any) {
    return {
      message: "Profile updated successfully",
      data,
    };
  }
}

export const userService = new UserService();

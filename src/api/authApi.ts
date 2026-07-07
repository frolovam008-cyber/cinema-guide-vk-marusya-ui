import { api } from "./api";
import type { AuthInfo, User, RegisterData, SuccessfulResult } from "../types/types";

export const authApi = {
  // Логин (cookie-based)
  login: (data: AuthInfo) => {
    const formData = new URLSearchParams();
    formData.append("email", data.email);
    formData.append("password", data.password);

    return api.post<SuccessfulResult>("/auth/login", formData);
  },

  // Логаут
  logout: () => api.get<SuccessfulResult>("/auth/logout"),

  // Регистрация
  register: (data: RegisterData) => {
    const formData = new URLSearchParams();
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("name", data.name);
    formData.append("surname", data.surname);

    return api.post<SuccessfulResult>("/user", formData);
  },

  // Получение профиля текущего пользователя
  getProfile: () => api.get<User>("/profile"),
};



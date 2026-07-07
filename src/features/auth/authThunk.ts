import { createAsyncThunk } from "@reduxjs/toolkit";
import { authApi } from "../../api/authApi";
import type { AuthInfo, User, RegisterData } from "../../types/types";
import { handleAxiosError } from "../../utils/helpers/handleAxiosError";

// Логин
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials: AuthInfo, { rejectWithValue }) => {
    try {
      // Логин (cookie-based)
      await authApi.login(credentials); // { result: true }
      // Получаем профиль после успешного логина
      const profile = await authApi.getProfile();
      return profile.data as User;
    } catch (error: unknown) {
      return rejectWithValue(handleAxiosError(error, "Failed to login"));
    }
  },
);

// Регистрация
export const registerUser = createAsyncThunk(
  "auth/register",
  async (data: RegisterData, { rejectWithValue }) => {
    try {
      await authApi.register(data); // { result: true }
      const profile = await authApi.getProfile(); // получаем user
      return profile.data as User;
    } catch (error: unknown) {
      return rejectWithValue(handleAxiosError(error, "Failed to register"));
    }
  },
);

// Получение профиля (на старте приложения)
export const fetchProfile = createAsyncThunk(
  "auth/profile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await authApi.getProfile();
      return response.data as User;
    } catch (error: unknown) {
      return rejectWithValue(
        handleAxiosError(error, "Failed to fetch profile"),
      );
    }
  },
);

// Logout
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await authApi.logout(); // GET /auth/logout
      return response.data.result; // true или false
    } catch (error: unknown) {
      return rejectWithValue(handleAxiosError(error, "Failed to logout"));
    }
  },
);

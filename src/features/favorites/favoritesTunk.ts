import { createAsyncThunk } from "@reduxjs/toolkit";
import { favoritesApi } from "../../api/favoritesApi";
import type { Movie } from "../../types/types";
import { handleAxiosError } from "../../utils/helpers/handleAxiosError";

// Получение списка избранного
export const fetchFavorites = createAsyncThunk<Movie[]>(
  "favorites/fetchFavorites",
  async (_, { rejectWithValue }) => {
    try {
      const response = await favoritesApi.getFavorites();
      return response.data; // API возвращает массив Movie[]
    } catch (error: unknown) {
      return rejectWithValue(
        handleAxiosError(error, "Failed to load favorites"),
      );
    }
  },
);

// Добавление в избранное
export const addFavorite = createAsyncThunk<Movie, Movie>(
  "favorites/addFavorite",
  async (movie, { rejectWithValue }) => {
    try {
      // API возвращает только { result: boolean }
      await favoritesApi.addFavorite(movie.id);
      return movie; // возвращаем сам фильм для добавления в state
    } catch (error: unknown) {
      return rejectWithValue(handleAxiosError(error, "Failed to add favorite"));
    }
  },
);

// Удаление из избранного
interface RemoveFavoriteResponse {
  movieId: number;
  result: boolean;
}

export const removeFavorite = createAsyncThunk<RemoveFavoriteResponse, number>(
  "favorites/removeFavorite",
  async (movieId, { rejectWithValue }) => {
    try {
      const response = await favoritesApi.removeFavorite(movieId);
      return { movieId, ...response.data }; // response.data = { result: boolean }
    } catch (error: unknown) {
      return rejectWithValue(
        handleAxiosError(error, "Failed to remove favorite"),
      );
    }
  },
);

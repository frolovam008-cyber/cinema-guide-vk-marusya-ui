import { api } from "./api";
import type { Movie,SuccessfulResult } from "../types/types";

export const favoritesApi = {
  getFavorites: () => api.get<Movie[]>("/favorites"),

  addFavorite: (movieId: number) =>
    api.post<SuccessfulResult>(
      "/favorites",
      new URLSearchParams({ id: String(movieId) }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    ),

  removeFavorite: (movieId: number) =>
    api.delete<SuccessfulResult>(`/favorites/${movieId}`),
};

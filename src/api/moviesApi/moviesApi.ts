import { api } from "../api";
import type { Movie } from "../../types/types";
import type { GetMoviesFilters } from "./moviesApiTypes";


export const moviesApi = {
  getMovies: (filters?: GetMoviesFilters) =>
    api.get<Movie[]>("/movie", { params: filters }),

  getTop10: () => api.get<Movie[]>("/movie/top10"),
  getGenres: () => api.get<string[]>("/movie/genres"),
  getMovieById: (movieId: number) => api.get<Movie>(`/movie/${movieId}`),
  getRandomMovie: () => api.get<Movie>("/movie/random"),
};

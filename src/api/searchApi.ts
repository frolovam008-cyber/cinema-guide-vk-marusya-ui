import { api } from "./api";
import type { Movie } from "../types/types";

export const searchApi = {
  searchMovies: (query: string) =>
    api.get<Movie[]>("/movie", { params: { search: query } }),
};

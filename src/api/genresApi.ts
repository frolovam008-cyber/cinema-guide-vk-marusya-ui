import { api } from "./api";
export type Genre = string;

export const genresApi = {
  getGenres: () => api.get<Genre[]>("/movie/genres"),
};

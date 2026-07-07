import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "../feachers/movies/moviesSlice";
import genresReducer from "../feachers/genres/genresSlice";
import authReducer from "../feachers/auth/authSlice";
import favoritesReducer from "../feachers/favorites/favoritesSlice";

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    genres: genresReducer,
    auth: authReducer,
    favorites: favoritesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

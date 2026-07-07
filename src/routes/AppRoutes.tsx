import { Routes, Route } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import Home from "../pages/HomePage/HomePage";
import Movie from "../pages/MoviePage/MoviePage";
import { ProfilePage } from "../pages/ProfilePage/ProfilePage";
import { GenresPage } from "../pages/GenresPage/GenresPage";
import GenreMoviesPage from "../pages/GenreMoviePage/GenreMoviePage";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<AppLayout />}>
      <Route index element={<Home />} />
      <Route path="movie/:id" element={<Movie />} />
      <Route path="genres" element={<GenresPage />} />{" "}
      {/* Страница с 8 карточками жанров */}
      <Route path="genre/:name" element={<GenreMoviesPage />} />{" "}
      {/* Страница фильмов по жанру */}
      <Route path="profile" element={<ProfilePage />} />
      {/* <Route path="*" element={<NotFound />} /> */}
    </Route>
  </Routes>
);

export default AppRoutes;

import React from "react";
import { GenreMovieList } from "../../components/Genre/GenreMovieList/GenreMovieList";

export const GenreMoviesPage: React.FC = () => {
  return (
    <div className="genre-movies">
      <GenreMovieList />
    </div>
  );
};

export default GenreMoviesPage;

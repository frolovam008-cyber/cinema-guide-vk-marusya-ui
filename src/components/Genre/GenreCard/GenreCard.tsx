import React from "react";
import { Link } from "react-router-dom";
import type { Genre } from "../GenresData/GenresData";

interface GenreCardProps {
  genre: Genre;
}

export const GenreCard: React.FC<GenreCardProps> = ({ genre }) => {
  return (
    <div className="genres__card">
      {/* Ссылка ведет на страницу GenreMoviesPage */}
      <Link to={`/genre/${genre.name}`} className="genres__card-link">
        <div className="genres__card-top">
          <img
            className="genres__card-img"
            src={genre.imageUrl}
            alt={genre.title}
          />
        </div>
        <div className="genres__card-bottom">
          <span className="genres__card-title">{genre.title}</span>
        </div>
      </Link>
    </div>
  );
};

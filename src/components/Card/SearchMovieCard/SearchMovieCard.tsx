import React from "react";
import type { Movie } from "../../../types/types";
import Rating from "../../Rating/Rating";
import "./SearchMovieCard.scss";
import defaultImg from "../../../assets/images/default.jpg";

interface MovieCardProps {
  movie: Movie;
  onClick?: () => void;
}

export const SearchMovieCard: React.FC<MovieCardProps> = ({
  movie,
  onClick,
}) => {
  return (
    <div className="search-card" onClick={onClick}>
      <div className="search-card__left">
        <img
          className="search-card__left-img"
          src={movie.backdropUrl || defaultImg}
          alt={movie.title}
        />
      </div>
      <div className="search-card__right">
        <div className="search-card__right-top">
          <Rating value={movie.tmdbRating} className="rating--small" />
          <span className="search-card__right-top-year">
            {movie.releaseYear}
          </span>
          <span className="search-card__right-top-genres">
            {movie.genres.slice(0, 2).join(", ") || "Жанр не указан"}
          </span>
          <span className="search-card__right-top-runtime">
            {movie.runtime} мин
          </span>
        </div>
        <div className="search-card__right-bottom">
          <h4 className="search-card__title">{movie.title}</h4>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from "react";
import type { Movie } from "../../../types/types";
import { Button } from "../../../shared/ui/Button/Button";
import { FavoriteButton } from "../../../shared/ui/Button/FavoriteButton/FavoriteButton";
import Rating from "../../Rating/Rating";
import MovieInfo from "./MovieInfo";
import { TrailerModal } from "../../../shared/ui/Modal/TrailerModal/TrailerModal";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../../store/store";
import {
  addFavorite,
  removeFavorite,
} from "../../../features/favorites/favoritesTunk";
import { toast } from "react-toastify";
import "./MovieCard.scss";
import { openAuthModal } from "../../../features/auth/authSlice";
import defaultImg from "../../../assets/images/default.jpg";

interface MovieCardProps {
  movie: Movie;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const [isPlotExpanded, setIsPlotExpanded] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const togglePlot = () => {
    setIsPlotExpanded((prev) => !prev);
  };

  // авторизация = есть user
  const isAuth = useSelector((state: RootState) => Boolean(state.auth.user));

  // есть ли фильм в избранном
  const favorites = useSelector((state: RootState) => state.favorites.list);
  const isFavorite = favorites.some((fav) => fav.id === movie.id);

  const handleFavoriteClick = () => {
    if (!isAuth) {
      toast.dismiss();
      toast.info("Войдите, чтобы добавить в избранное ❤️");

      dispatch(openAuthModal()); // ✅ открываем модалку авторизации
      return;
    }

    if (isFavorite) {
      dispatch(removeFavorite(movie.id));
    } else {
      dispatch(addFavorite(movie));
    }
  };

  const handleCloseTrailer = () => setIsTrailerOpen(false);

  return (
    <div className="movie-card">
      <div className="movie-card__container">
        {/* Левая часть */}
        <div className="movie-card__left">
          <div className="movie-card__left-info">
            <div className="movie-card__left-top">
              <Rating value={movie.tmdbRating} />

              <span className="movie-card__left-top-year">
                {movie.releaseYear}
              </span>

              <span className="movie-card__left-top-genres">
                {movie.genres?.slice(0, 2).join(", ") || "Жанр не указан"}
              </span>

              <span className="movie-card__left-top-runtime">
                {movie.runtime} мин
              </span>
            </div>

            <h2 className="movie-card__left-title">{movie.title}</h2>

            <p
              className={`random-movie-card__left-plot ${
                isPlotExpanded ? "expanded" : "collapsed"
              }`}
              onClick={togglePlot}
            >
              {movie.plot}
            </p>

            <div className="movie-card__left-buttons">
              <Button
                className="btn--trailer-movie"
                onClick={() => setIsTrailerOpen(true)}
              >
                Трейлер
              </Button>

              <FavoriteButton
                isFavorite={isFavorite}
                onToggle={handleFavoriteClick}
              />
            </div>
          </div>
        </div>

        {/* Правая часть */}
        <div className="movie-card__right">
          <img
            src={movie.backdropUrl || movie.posterUrl || defaultImg}
            alt={movie.title}
          />
        </div>
      </div>

      <div className="movie-card__bottom">
        <h2 className="movie-card__bottom-header">О Фильме</h2>
        <MovieInfo movie={movie} />
      </div>

      {/* Модалка трейлера */}
      {isTrailerOpen && (
        <TrailerModal
          trailerUrl={movie.trailerUrl}
          movieTitle={movie.title}
          onClose={handleCloseTrailer}
        />
      )}
    </div>
  );
};

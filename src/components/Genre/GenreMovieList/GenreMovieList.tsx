import React, { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams, Link } from "react-router-dom";
import type { AppDispatch, RootState } from "../../../store/store";
import { fetchMovies } from "../../../feachers/movies/moviesThunk";
import { Button } from "../../../shared/ui/Button/Button";
import { genres } from "../GenresData/GenresData";
import { useMoviesPerRow } from "../../../hooks/useMoviesPerRow";
import { ToGenresIcon } from "../../../shared/ui/icons";
import "./GenreMovieList.scss";

const INITIAL_ROWS = 3;

export const GenreMovieList: React.FC = () => {
  const { name: genreName } = useParams<{ name: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const {
    list: movies,
    loading,
    error,
  } = useSelector((state: RootState) => state.movies);

  const [rowsToShow, setRowsToShow] = useState(INITIAL_ROWS);

  const listRef = useRef<HTMLUListElement>(null);
  const moviesPerRow = useMoviesPerRow(listRef);

  useEffect(() => {
    if (!movies.length) {
      dispatch(fetchMovies());
    }
  }, [dispatch, movies.length]);

  if (!moviesPerRow) return null;
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!genreName) return <div>Жанр не найден</div>;

  const currentGenre = genres.find((genre) => genre.name === genreName);
  const genreTitle = currentGenre?.title ?? genreName;

  const filteredMovies = movies.filter((movie) =>
    movie.genres.includes(genreName),
  );

  if (!filteredMovies.length) {
    return <div>Фильмов с жанром «{genreTitle}» нет</div>;
  }

  const visibleMoviesCount = rowsToShow * moviesPerRow;
  const visibleMovies = filteredMovies.slice(0, visibleMoviesCount);
  const canShowMore = visibleMovies.length < filteredMovies.length;

  return (
    <div className="genre-movies__page">
      <h2 className="genre-movies__title">
        <Link to="/genres" className="genre-movies__title-link">
          {<ToGenresIcon />}
        </Link>
        {genreTitle}
      </h2>

      <ul ref={listRef} className="genre-movies__list">
        {visibleMovies.map((movie) => (
          <li key={movie.id} className="genre-movies__list-item">
            <Link to={`/movie/${movie.id}`} className="genre-movies__link">
              <img
                className="genre-movies__image"
                src={movie.posterUrl}
                alt={movie.title}
              />
            </Link>
          </li>
        ))}
      </ul>

      {canShowMore && (
        <div className="genre-movies__btn-wrapper">
          <Button
            className="btn--show-more"
            onClick={() => setRowsToShow((prev) => prev + 1)}
          >
            Показать ещё
          </Button>
        </div>
      )}
    </div>
  );
};

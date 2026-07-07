import { useEffect, useRef } from "react";
import type { ChangeEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../../store/store";
import { searchMovies } from "../../../../features/movies/moviesThunk";
import {
  setSearchQuery,
  clearSearch,
  closeSearchDropdown,
} from "../../../../features/movies/moviesSlice";
import { useDebounce } from "../../../../hooks/useDebounce";
import { useOutsideClick } from "../../../../hooks/useOutsideClick";
import { useNavigate } from "react-router-dom";
import { SearchMovieCard } from "../../../Card/SearchMovieCard/SearchMovieCard";
import { Button } from "../../../../shared/ui/Button/Button";
import { CrossIcon, LensIcon } from "../../../../shared/ui/icons";
import "./SearchInput.scss";

export const SearchInput: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { searchQuery, searchResults, searchLoading, searchOpen } = useSelector(
    (state: RootState) => state.movies,
  );

  const debouncedQuery = useDebounce(searchQuery, 400);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useOutsideClick(wrapperRef, () => dispatch(closeSearchDropdown()));

  useEffect(() => {
    if (debouncedQuery.trim().length > 0) {
      dispatch(searchMovies(debouncedQuery));
    } else {
      dispatch(clearSearch());
    }
  }, [debouncedQuery, dispatch]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const handleClear = () => {
    dispatch(clearSearch());
  };

  const handleSelect = (id: number) => {
    navigate(`/movie/${id}`);
    dispatch(clearSearch());
  };

  return (
    <div className="search-wrapper" ref={wrapperRef}>
      <div className="search-wrapper__input">
        <span className="search-wrapper__input-icon">
          <Button
            icon={<LensIcon />}
            iconPosition="center"
            className="btn--lens"
            onClick={handleClear}
          />
        </span>
        <input
          type="text"
          className="search-wrapper__input-field"
          value={searchQuery}
          onChange={handleChange}
          placeholder="Поиск"
        />
        {searchQuery && (
          <Button
            icon={<CrossIcon />}
            iconPosition="center"
            className="search-wrapper__input-clear btn--cross"
            onClick={handleClear}
          />
        )}
      </div>
      {searchOpen && searchResults.length > 0 && (
        <ul className="search-wrapper__results"   onPointerDown={(e) => e.stopPropagation()} >
          {searchResults.slice(0, 5).map((movie) => (
            <li key={movie.id} className="search-wrapper__results-item">
              <SearchMovieCard
                movie={movie}
                onClick={() => handleSelect(movie.id)}
              />
            </li>
          ))}
        </ul>
      )}

      {searchOpen && (
        <p
          className={`search-wrapper__loading ${
            searchLoading ? "search-wrapper__loading--visible" : ""
          }`}
        >
          Загрузка...
        </p>
      )}
    </div>
  );
};

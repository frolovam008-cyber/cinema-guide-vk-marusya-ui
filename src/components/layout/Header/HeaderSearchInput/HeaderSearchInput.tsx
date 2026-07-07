import React, { useEffect, useRef } from "react";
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
import { SearchMovieCardSwiper } from "../../../../components/Card/SearchMovieCardSwiper/SearchMovieCardSwiper";
import { Button } from "../../../../shared/ui/Button/Button";
import { CrossIcon, LensIcon } from "../../../../shared/ui/icons";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import "./HeaderSearchInput.scss";

interface HeaderSearchInputProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  onCloseModal: () => void;
}

export const HeaderSearchInputSwiper: React.FC<HeaderSearchInputProps> = ({
  inputRef,
  onCloseModal,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { searchQuery, searchResults, searchLoading, searchOpen } = useSelector(
    (state: RootState) => state.movies,
  );

  const wrapperRef = useRef<HTMLDivElement | null>(null);

  // закрытие dropdown/модалки при клике вне
  useOutsideClick(wrapperRef, () => {
    dispatch(closeSearchDropdown());
    inputRef.current?.blur();
  });

  const debouncedQuery = useDebounce(searchQuery, 400);

  // debounce поиск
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

  const handleFocus = () => {
    if (searchQuery.trim()) {
      dispatch(searchMovies(searchQuery));
    }
  };

  const handleClear = () => {
    dispatch(clearSearch());
    inputRef.current?.blur();
  };

  const handleSelect = (id: number) => {
    navigate(`/movie/${id}`);
    dispatch(closeSearchDropdown()); // закрываем dropdown/модалку
    onCloseModal();
    inputRef.current?.blur();
  };

  return (
    <div className="header-search-wrapper" ref={wrapperRef}>
      <div
        className="header-search-wrapper__input"
        onClick={() => inputRef.current?.focus()}
      >
        <span className="header-search-wrapper__input-icon">
          <Button
            icon={<LensIcon />}
            iconPosition="center"
            className="btn--lens-swiper"
            onClick={handleClear}
          />
        </span>

        <input
          ref={inputRef}
          type="text"
          className="header-search-wrapper__input-field"
          value={searchQuery}
          onChange={handleChange}
          onFocus={handleFocus}
          placeholder="Поиск"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          autoCorrect="off"
        />

        {searchQuery && (
          <Button
            icon={<CrossIcon />}
            iconPosition="center"
            className="header-search-wrapper__input-clear btn--cross"
            onClick={handleClear}
          />
        )}
      </div>

      {searchOpen && searchResults.length > 0 && (
        <div
          className="header-search-wrapper__swiper-container"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <Swiper
            modules={[Pagination]}
            spaceBetween={16}
            slidesPerView="auto"
            pagination={{ clickable: true }}
            className="header-search-wrapper__swiper"
          >
            {searchResults.slice(0, 10).map((movie) => (
              <SwiperSlide key={movie.id}>
                <SearchMovieCardSwiper
                  movie={movie}
                  onClick={() => handleSelect(movie.id)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      {searchOpen && (
        <p
          className={`header-search-wrapper__loading ${
            searchLoading ? "header-search-wrapper__loading--visible" : ""
          }`}
        >
          Загрузка...
        </p>
      )}
    </div>
  );
};

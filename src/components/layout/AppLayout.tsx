import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Header } from "./Header/Header";
import { Footer } from "./Footer/Footer";
import { fetchProfile } from "../../feachers/auth/authThunk";
import { fetchFavorites } from "../../feachers/favorites/favoritesTunk";
import type { AppDispatch } from "../../store/store";

export const AppLayout: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchFavorites());
  }, [dispatch]);

  return (
    <div className="container">
      <Header />
      <main className="main">
        <Outlet />
        {/* Здесь будут рендериться страницы */}
      </main>
      <Footer />
    </div>
  );
};

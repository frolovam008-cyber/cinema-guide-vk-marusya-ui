import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { fetchFavorites } from "../../feachers/favorites/favoritesTunk";
import { UserSettings } from "./UserSettings/UserSettings";
import { FavoritesList } from "../Favorites/FavoritesList";
import { HeartIcon, UserIcon } from "../../shared/ui/icons";
import { Button } from "../../shared/ui/Button/Button";
import "./Profile.scss";

const Profile = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [activeTab, setActiveTab] = useState<"favorites" | "settings">(
    "settings",
  );
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  // Проверка ширины экрана
  useEffect(() => {
    const checkScreen = () => setIsSmallScreen(window.innerWidth <= 1280);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Загружаем избранное только при переходе на вкладку "Избранное"
  useEffect(() => {
    if (activeTab === "favorites") {
      dispatch(fetchFavorites());
    }
  }, [activeTab, dispatch]);

  return (
    <div className="profile__inner">
      {/* Вкладки */}
      <div className="profile__wrapper">
        <Button
          onClick={() => setActiveTab("favorites")}
          icon={<HeartIcon />}
          iconPosition="left"
          className={`profile__tab btn--favorites ${activeTab === "favorites" ? "active" : ""}`}
        >
          {isSmallScreen ? "Избранное" : "Избранные фильмы"}
        </Button>

        <Button
          onClick={() => setActiveTab("settings")}
          icon={<UserIcon />}
          iconPosition="left"
          className={`profile__tab btn--settings ${activeTab === "settings" ? "active" : ""}`}
        >
          {isSmallScreen ? "Настройки" : "Настройки аккаунта"}
        </Button>
      </div>
      {/* Контент вкладок */}
      {activeTab === "settings" && <UserSettings />}

      {activeTab === "favorites" && <FavoritesList />}
    </div>
  );
};

export default Profile;

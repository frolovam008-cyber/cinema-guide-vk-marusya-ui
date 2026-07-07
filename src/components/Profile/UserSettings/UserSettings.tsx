import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../../store/store";
import { Button } from "../../../shared/ui/Button/Button";
import { logoutUser } from "../../../features/auth/authThunk";
import { AuthEnvelopeIcon } from "../../../shared/ui/icons";
import "./UserSettings.scss";

export const UserSettings: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  if (!user)
    return <div className="settings__unauthorized">Вы не авторизованы!</div>;

  return (
    <div className="settings">
      <div className="settings__list">
        <div className="settings__item">
          <span className="settings__initials">
            {user.name?.[0]?.toUpperCase()}
            {user.surname?.[0]?.toUpperCase()}
          </span>
          <div className="settings__info">
            <span className="settings__label">Имя Фамилия</span>
            <span className="settings__field">
              {user.name} {user.surname}
            </span>
          </div>
        </div>

        <div className="settings__item">
          <span className="settings__initials">
            <AuthEnvelopeIcon />
          </span>
          <div className="settings__info">
            <span className="settings__label">Электронная почта</span>
            <span className="settings__field">{user.email}</span>
          </div>
        </div>
      </div>

      <Button className="btn--logout" onClick={handleLogout}>
        Выйти из аккаунта
      </Button>
    </div>
  );
};

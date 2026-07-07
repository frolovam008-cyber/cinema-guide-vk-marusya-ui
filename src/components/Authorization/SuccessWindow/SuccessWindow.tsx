import React from "react";
import logoBlack from "../../../assets/images/logo_black.png";
import { Button } from "../../../shared/ui/Button/Button";
import "./SuccessWindow.scss";

interface SuccessWindowProps {
  onEnterClick: () => void;
}

export const SuccessWindow: React.FC<SuccessWindowProps> = ({ onEnterClick }) => {
  return (
    <div className="success-modal">
      <img src={logoBlack} alt="Logo" className="success-modal__logo" />

      <h2 className="success-modal__title">
        Регистрация завершена
      </h2>

      <p className="success-modal__text">
        Используйте вашу электронную почту для входа
      </p>

      <Button className="success-modal__button" onClick={onEnterClick}>
        Войти
      </Button>
    </div>
  );
};

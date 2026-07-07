import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import NavBar from "../Header/NavBar/NavBar";
import { Logo } from "../../../shared/ui/Logo/Logo";
import logoWhite from "../../../assets/images/logo_white.png";
import { Button } from "../../../shared/ui/Button/Button";
import { SearchInput } from "./SearchInput/SearchInput";
import AuthModal from "../../../shared/ui/Modal/AuthModal/AuthModal";
import type { RootState, AppDispatch } from "../../../store/store";
import { UserIcon } from "../../../shared/ui/icons/UserIcon";
import "./Header.scss";
import { HeaderSearch } from "./HeaderSearch/HeaderSearch";
import {
  openAuthModal,
  closeAuthModal,
} from "../../../feachers/auth/authSlice";

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { user, isAuthModalOpen } = useSelector(
    (state: RootState) => state.auth,
  );

  const handleAccountClick = () => {
    if (user) {
      navigate("/profile");
    } else {
      dispatch(openAuthModal());
    }
  };

  return (
    <header className="header">
      <Logo src={logoWhite} width={143.33} height={32} />
      <div className="header__right">
        <div className="header__center">
          <NavBar />
          <SearchInput />
          <HeaderSearch />
        </div>

        <Button className="btn--account" onClick={handleAccountClick}>
          {user ? (
            <span className="btn__account-name">
              {user.name} {user.surname}
            </span>
          ) : (
            <span className="btn__account-text">Войти</span>
          )}
          <span className="btn__account-icon">
            <UserIcon />
          </span>
        </Button>
      </div>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => dispatch(closeAuthModal())}
      />
    </header>
  );
};

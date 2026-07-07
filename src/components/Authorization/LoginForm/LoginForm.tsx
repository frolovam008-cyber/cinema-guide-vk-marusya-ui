import React, { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../../../feachers/auth/authThunk";
import type { RootState, AppDispatch } from "../../../store/store";

import { Button } from "../../../shared/ui/Button/Button";
import { AuthInput } from "../AuthInput/AuthInput";

import { AuthEnvelopeIcon, AuthPasswordIcon } from "../../../shared/ui/icons";

import { loginSchema } from "../../../utils/validators/loginSchema";
import type { LoginSchema } from "../../../utils/validators/loginSchema";

import logoBlack from "../../../assets/images/logo_black.png";
import "./LoginForm.scss";

export const LoginForm: React.FC<{
  onRegisterClick?: () => void;
}> = ({ onRegisterClick }) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (error) {
      console.log("Register error:", error);
    }
  }, [error]);

  const methods = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { reset, handleSubmit } = methods;

  const onSubmit: SubmitHandler<LoginSchema> = async (data) => {
    try {
      await dispatch(loginUser(data)).unwrap();

      reset();
      navigate("/profile");
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <FormProvider {...methods}>
      <form className="login-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <img className="login-form__logo" src={logoBlack} alt="Logo" />

        <AuthInput
          name="email"
          type="email"
          placeholder="Электронная почта"
          icon={<AuthEnvelopeIcon />}
          autoFocus
        />

        <AuthInput
          name="password"
          type="password"
          placeholder="Пароль"
          icon={<AuthPasswordIcon />}
        />

        <Button type="submit" className="btn--submit" disabled={loading}>
          {loading ? "Загрузка..." : "Войти"}
        </Button>

        <Button
          type="button"
          className="btn--have-password"
          onClick={onRegisterClick}
        >
          Регистрация
        </Button>
      </form>
    </FormProvider>
  );
};

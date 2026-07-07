import React, { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";

import { registerUser } from "../../../features/auth/authThunk";
import type { RootState, AppDispatch } from "../../../store/store";
import { Button } from "../../../shared/ui/Button/Button";

import logoBlack from "../../../assets/images/logo_black.png";
import "./RegisterForm.scss";

import { AuthInput } from "../AuthInput/AuthInput";
import {
  AuthEnvelopeIcon,
  AuthPasswordIcon,
  AuthNameIcon,
} from "../../../shared/ui/icons";

import { registerSchema } from "../../../utils/validators/registerSchema";
import type { RegisterSchema } from "../../../utils/validators/registerSchema";

export const RegisterForm: React.FC<{
  onLoginClick?: () => void;
  onSuccess?: () => void;
}> = ({ onLoginClick, onSuccess }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (error) {
      console.log("Register error:", error);
    }
  }, [error]);

  const methods = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      name: "",
      surname: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit: SubmitHandler<RegisterSchema> = (data) => {
    const { email, password, name, surname } = data;

    dispatch(registerUser({ email, password, name, surname })).then(() => {
      onSuccess?.();
    });
  };

  return (
    <FormProvider {...methods}>
      <form
        className="register-form"
        onSubmit={methods.handleSubmit(onSubmit)}
        noValidate
      >
        <img className="register-form__logo" src={logoBlack} alt="Logo" />
        <h2 className="register-form__title">Регистрация</h2>

        <AuthInput
          name="email"
          type="email"
          placeholder="Email"
          icon={<AuthEnvelopeIcon />}
        />

        <AuthInput name="name" placeholder="Имя" icon={<AuthNameIcon />} />

        <AuthInput
          name="surname"
          placeholder="Фамилия"
          icon={<AuthNameIcon />}
        />

        <AuthInput
          name="password"
          type="password"
          placeholder="Пароль"
          icon={<AuthPasswordIcon />}
        />

        <AuthInput
          name="confirmPassword"
          type="password"
          placeholder="Подтвердите пароль"
          icon={<AuthPasswordIcon />}
        />

        <Button type="submit" className="btn--submit" disabled={loading}>
          {loading ? "Загрузка..." : "Создать аккаунт"}
        </Button>

        <Button
          type="button"
          className="btn--have-password"
          onClick={onLoginClick}
        >
          У меня есть пароль
        </Button>
      </form>
    </FormProvider>
  );
};

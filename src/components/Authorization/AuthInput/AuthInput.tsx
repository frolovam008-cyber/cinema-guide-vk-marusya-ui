import React, { useState, useRef } from "react";
import { Controller, useFormContext } from "react-hook-form";
import clsx from "clsx";

import { Button } from "../../../shared/ui/Button/Button";
import { EyeOpenIcon, EyeClosedIcon } from "../../../shared/ui/icons";
import { usePasswordToggle } from "../../../hooks/usePasswordToggle";

import "./AuthInput.scss";

interface AuthInputProps {
  name: string;
  type?: string;
  placeholder?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  autoFocus?: boolean;
}

export const AuthInput: React.FC<AuthInputProps> = ({
  name,
  type = "text",
  placeholder,
  icon,
  disabled,
  autoFocus,
}) => {
  const { control } = useFormContext();
  const [focused, setFocused] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);

  const { isPassword, showPassword, inputType, handlers } =
    usePasswordToggle(type);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const filled = Boolean(field.value);

        return (
          <div
            className={clsx("auth-input", {
              "is-focused": focused,
              "is-filled": filled,
              "is-error": !!fieldState.error,
              "is-disabled": disabled,
            })}
          >
            <div className="auth-input__wrapper" ref={wrapperRef}>
              {icon && <span className="auth-input__icon-left">{icon}</span>}

              <input
                className="auth-input__field"
                {...field}
                type={inputType}
                placeholder={placeholder}
                disabled={disabled}
                autoFocus={autoFocus}
                aria-invalid={!!fieldState.error}
                onFocus={() => setFocused(true)}
                onBlur={() => {
                  setFocused(false);
                  field.onBlur();
                }}
              />

              {isPassword && filled && (
                <Button
                  type="button"
                  className="btn--eye auth-input__eye"
                  icon={showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
                  iconPosition="center"
                  title="Показать пароль"
                  tabIndex={-1}
                  {...handlers}
                />
              )}
            </div>

            {fieldState.error && (
              <span className="auth-input__error" role="alert">
                {fieldState.error.message}
              </span>
            )}
          </div>
        );
      }}
    />
  );
};

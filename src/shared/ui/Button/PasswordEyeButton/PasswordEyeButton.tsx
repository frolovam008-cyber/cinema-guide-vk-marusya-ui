import React, { memo } from "react";
import { Button } from "../Button";
import { EyeOpenIcon, EyeClosedIcon } from "../../icons";
import clsx from "clsx";

interface PasswordEyeButtonProps {
  showPassword: boolean;
  handlers: React.HTMLAttributes<HTMLButtonElement>;
}

export const PasswordEyeButton = memo<PasswordEyeButtonProps>(
  ({ showPassword, handlers }) => {
    return (
      <Button
        type="button"
        className={clsx("btn--eye auth-input__eye", showPassword && "is-open")}
        iconPosition="center"
        tabIndex={-1}
        {...handlers}
      >
        <span className="eye-icons">
          <EyeClosedIcon className="eye-icon eye-icon--closed" />
          <EyeOpenIcon className="eye-icon eye-icon--open" />
        </span>
      </Button>
    );
  },
);

import { useState } from "react";
import { LoginForm } from "../../Authorization/LoginForm/LoginForm";
import { RegisterForm } from "../../Authorization/RegisterForm/RegisterForm";
import { SuccessWindow } from "../SuccessWindow/SuccessWindow";
import {Button} from "../../../shared/ui/Button/Button";
import { CrossIcon } from "../../../shared/ui/icons";
import "./AuthForm.scss";

type AuthType = "login" | "registration" | "success";
interface AuthFormProps {
  onClose: () => void; // теперь AuthForm знает, как закрыть модалку
}

export const AuthForm: React.FC<AuthFormProps> = ({ onClose }) => {
  const [authType, setAuthType] = useState<AuthType>("login");
  return (
    
    <div className="auth-form">
       <Button
                icon={<CrossIcon/>}
                iconPosition="center"
                className="btn--cross auth-form__btn-close"
                onClick={ onClose }
              />
        <div className="auth-form__content">
        {authType === "login" && (
          <LoginForm onRegisterClick={() => setAuthType("registration")} />
        )}

        {authType === "registration" && (
          <RegisterForm
            onLoginClick={() => setAuthType("login")}
            onSuccess={() => setAuthType("success")}
          />
        )}

        {authType === "success" && (
          <SuccessWindow
            onEnterClick={() => setAuthType("login")}
          
          />
        )}
      </div>
    </div>
  );
};

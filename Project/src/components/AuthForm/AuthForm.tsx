import { FC, useState } from "react";
import { Modal } from "../ui/Modal/Modal";
import "./AuthForm.css";
import { RegisterForm } from "../RegisterForm/RegisterForm";
import { LoginForm } from "../LoginForm/LoginForm";
import { SuccessfullForm } from "../SuccessfullForm/SuccessfullForm";

interface AuthFormProps {
  onClose: () => void;
  onLoginSuccess?: () => void;
}

export const AuthForm: FC<AuthFormProps> = ({
  onClose,
  onLoginSuccess
}) => {
  const [authType, setAuthType] = useState<"login" | "register" | "success">("login");

  const handleAuthTypeChange = () => {
    setAuthType(prevState => prevState === "login" ? "register" : "login");
  };

  const handleRegistrationSuccess = () => {
    setAuthType("success");
  };

  const handleLoginSuccess = () => {
    onLoginSuccess?.();
    onClose();
  };

  return (
    <Modal onClose={onClose}>
      <div className="auth-form__content">
        <span className="auth-form__title">
          <img
            className="auth-form__img"
            src='/assets/image/logo/main-logo-black.png'
            srcSet="/assets/image/logo/main-logo-black@2x.png 2x"
            alt="Логотип Маруся"
            width={143}
            height={32}
          />
        </span>

        {authType === "success" ? (
          <SuccessfullForm
            onClick={() => setAuthType("login")}
          />
        ) : authType === "register" ? (
          <RegisterForm
            onSwitchToLogin={() => handleAuthTypeChange()}
            onRegistrationSuccess={handleRegistrationSuccess}
          />
        ) : (
          <LoginForm
            onSwitchToRegister={() => handleAuthTypeChange()}
            onLoginSuccess={handleLoginSuccess}
          />
        )}
      </div>
    </Modal>
  );
};
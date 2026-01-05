import { FC, useState } from "react";
import { Button } from "../ui/Button/Button";
import { FormField } from "../ui/FormField/FormField";
import { LoginFormSchema, LoginUserForm } from "../../types/Form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import "./LoginForm.css"
import IconMail from '../../../assets/svg/icon-email.svg?react'
import IconPassword from '../../../assets/svg/icon-password.svg?react'
import { useUser } from "../../contexts/UserContext";

interface LoginFormProps {
  onSwitchToRegister: () => void;
  onLoginSuccess?: () => void;
}

export const LoginForm: FC<LoginFormProps> = ({
  onSwitchToRegister,
  onLoginSuccess
}) => {
  const { loginUser } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string>("");
  const { register, handleSubmit, formState: { errors }, watch } = useForm<LoginUserForm>({
    resolver: zodResolver(LoginFormSchema)
  });

  const email = watch('email');
  const password = watch('password');
  const isFormEmpty = !email || !password;

  const onSubmit = async (data: LoginUserForm) => {
    setServerError("");
    setIsLoading(true);
    try {
      await loginUser(data);
      onLoginSuccess && onLoginSuccess();
    } catch (error: any) {
      console.error('Login error:', error);
      setServerError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
        <FormField
          className={`${errors.email ? 'login-form__label login-form__label--error' : 'login-form__label'}`}
        >
          <IconMail
            width={24}
            height={24}
            className="login-form__svg"
          />
          <input
            type="email"
            placeholder="Электронная почта"
            {...register('email')}
            className={errors.email ? "login-form__input login-form__input--error" : "login-form__input"}
          />
        </FormField>

        <FormField
          className={`${errors.password ? 'login-form__label login-form__label--last login-form__label--error' : 'login-form__label login-form__label--last'}`}
        >
          <IconPassword
            width={24}
            height={24}
            className="login-form__svg"
          />
          <input
            type="password"
            placeholder="Пароль"
            {...register('password')}
            className={errors.password ? "login-form__input login-form__input--error" : "login-form__input"}
          />
        </FormField>

        <Button
          className="logim-form__btn"
          type="submit"
          kind="primary"
          isLoading={isLoading}
          isDisabled={isFormEmpty || isLoading}>
          Войти
        </Button>
        {serverError && (
          <div className="login-form__server-error">
            {serverError}
          </div>
        )}
      </form>

      <div className="login-form__footer">
        <button
          className="login-form__btn-register"
          onClick={onSwitchToRegister}
          type="button"
        >
          Регистрация
        </button>
      </div>
    </>
  );
};
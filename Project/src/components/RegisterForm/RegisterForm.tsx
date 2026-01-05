import { FC, useState } from "react";
import { RegisterFormSchema, RegisterUserData, RegisterUserForm } from "../../types/Form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormField } from "../ui/FormField/FormField";
import { Button } from "../ui/Button/Button";
import "./RegisterForm.css"
import IconMail from "../../../assets/svg/icon-email.svg?react"
import IconUser from "../../../assets/svg/icon-user.svg?react"
import IconPassword from "../../../assets/svg/icon-password.svg?react"
import { useUser } from "../../contexts/UserContext";

export interface IRegisterFormProps {
  onSwitchToLogin: () => void;
  onRegistrationSuccess: () => void;
}

export const RegisterForm: FC<IRegisterFormProps> = ({
  onSwitchToLogin,
  onRegistrationSuccess
}) => {
  const { registerUser } = useUser();
  const [isLoading, setIsLoading] = useState(false);
  const [passwordError, setPasswordError] = useState<string>("");
  const [serverError, setServerError] = useState<string>("");
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterUserForm>({
    resolver: zodResolver(RegisterFormSchema),
  });

  const password = watch("password");
  const confirmPassword = watch("confirmPassword");
  const email = watch('email');
  const surname = watch('surname');
  const name = watch('name');
  const isFormEmpty = !email || !password || !name || !surname || !confirmPassword;

  const onSubmit = async (data: RegisterUserForm) => {
    setServerError("");
    setIsLoading(true);

    const userData: RegisterUserData = {
      email: data.email,
      name: data.name,
      surname: data.surname,
      password: data.password,
    };

    if (password !== confirmPassword) {
      setPasswordError("Пароли не совпадают");
      return;
    }

    try {
      await registerUser(userData);
      onRegistrationSuccess && onRegistrationSuccess();
    } catch (error: any) {
      console.error('Login error:', error);
      setServerError(error.message);
    } finally {
      setIsLoading(false);
    }

    setPasswordError("");
  };

  return (
    <>
      <form className="register-form" onSubmit={handleSubmit(onSubmit)}>
        <span className="register-form__title">Регистрация</span>
        <FormField className={`${errors.email ? 'register-form__label register-form__label--error' : 'register-form__label'}`}>
          <IconMail
            width={24}
            height={24}
            className="register-form__svg"
          />
          <input
            type="email"
            {...register("email")}
            placeholder="Электронная почта"
            className={errors.email ? "register-form__input register-form__input--error" : "register-form__input"}
          />
        </FormField >
        <FormField className={`${errors.name ? 'register-form__label register-form__label--error' : 'register-form__label'}`}>
          <IconUser
            width={24}
            height={24}
            className="register-form__svg"
          />
          <input
            type="text"
            {...register("name")}
            placeholder="Имя"
            className={errors.name ? "register-form__input register-form__input--error" : "register-form__input"}
          />
        </FormField >
        <FormField className={`${errors.surname ? 'register-form__label register-form__label--error' : 'register-form__label'}`}>
          <IconUser
            width={24}
            height={24}
            className="register-form__svg"
          />
          <input
            type="text"
            {...register("surname")}
            placeholder="Фамилия"
            className={errors.surname ? "register-form__input register-form__input--error" : "register-form__input"}
          />
        </FormField >
        <FormField className={`${errors.password ? 'register-form__label register-form__label--error' : 'register-form__label'}`}>
          <IconPassword
            width={24}
            height={24}
            className="register-form__svg"
          />
          <input
            type="password"
            {...register("password")}
            placeholder="Пароль"
            className={errors.password ? "register-form__input register-form__input--error" : "register-form__input"}
          />
        </FormField >
        <FormField
          className={`${errors.confirmPassword ? 'register-form__label  register-form__label--error' : 'register-form__label register-form__label--last'}`}>
          <IconPassword
            width={24}
            height={24}
            className="register-form__svg"
          />
          <input
            type="password"
            {...register("confirmPassword")}
            placeholder="Подтвердите пароль"
            className={errors.confirmPassword ? "register-form__input register-form__input--last register-form__input--error" : "register-form__input register-form__input--last"}
          />
        </FormField >
        {passwordError && (
          <div className="register-form__error">{passwordError}</div>
        )}
        {serverError && (
          <div className="login-form__server-error">
            {serverError}
          </div>
        )}
        <Button
          className="register-form__btn-create"
          type="submit"
          kind="primary"
          isLoading={isLoading}
          isDisabled={isFormEmpty || isLoading}>

          Создать аккаунт
        </Button>
      </form>
      <div className="register-form__footer">
        <button
          className="register-form__btn"
          onClick={onSwitchToLogin}
          type="button"
        >
          У меня есть пароль
        </button>
      </div>
    </>
  )
}
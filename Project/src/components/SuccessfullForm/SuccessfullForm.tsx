import { FC } from "react"
import { Button } from "../ui/Button/Button";
import "./SuccessfullForm.css"

interface SuccessfullFormProps {
  onClick: () => void;
}

export const SuccessfullForm: FC<SuccessfullFormProps> = ({ onClick }) => {
  return (
    <div className="auth-success">
      <span className="auth-success__subtitle">Регистрация завершена</span>
      <p className="auth-success__text">Используйте вашу электронную почту для входа</p>
      <Button
        type="button"
        kind="primary"
        onClick={onClick}
      >Войти</Button>
    </div>
  )
}


import { FC } from "react";
import { Button } from "../ui/Button/Button";
import { useUser } from "../../contexts/UserContext";
import { useNavigate } from "react-router-dom";
import "./LogoutButton.css"

export interface ILogoutButtonProps { }

export const LogoutButton: FC<ILogoutButtonProps> = () => {

  const { logoutUser } = useUser();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div>
      <Button
        className="logout-button"
        onClick={handleLogout}
        kind="primary"
      >
        Выйти из аккаунта
      </Button>
    </div>
  )
}
import { FC } from "react";
import { User } from "../../types/User";
import "./UserView.css"

export interface UserViewProps {
  user: User;
};

export const UserView: FC<UserViewProps> = ({
  user
}) => {
  return (
    <div className="user-view">
      {user.name.slice(0, 1).toUpperCase()}
      {user.surname.slice(0, 1).toUpperCase()}
    </div>
  )

}
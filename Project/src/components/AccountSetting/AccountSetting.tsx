import { useUser } from "../../contexts/UserContext";
import "./AccountSetting.css"
import { UserView } from "../UserView/UserView";
import IconEmail from "../../../assets/svg/icon-email.svg?react"
import { LogoutButton } from "../LogoutButton/LogoutButton";

const AccountSetting = () => {
  const { user } = useUser();

  return (
    <div className="account-setting">
      <div className="account-setting__wrapper">
        <div className="account-setting__field">
          {user && <UserView user={user} />}
          <div className="account-setting__inner">
            <span className="account-setting__label">Имя Фамилия</span>
            <span className="account-setting__value">
              {user?.name} {user?.surname}
            </span>
          </div>
        </div>
        <div className="account-setting__field">
          <div className="account-setting__logo">
            <IconEmail
              width={24}
              height={24}
              className="account-setting__icon"
            />
          </div>
          <div className="account-setting__inner">
            <span className="account-setting__label">Электронная почта</span>
            <span className="account-setting__value">{user?.email}</span>
          </div>
        </div>
      </div>
      <LogoutButton />
    </div>
  )
}

export default AccountSetting;
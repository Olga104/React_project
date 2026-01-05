import { Loader } from "../../components/ui/Loader/Loader";
import { useUser } from "../../contexts/UserContext";
import { NavLink, Outlet } from "react-router-dom";
import "./AccountPage.css";
import { Button } from "../../components/ui/Button/Button";
import IconFavorite from "../../../assets/svg/icon-favorite.svg?react";
import IconUser from "../../../assets/svg/icon-user.svg?react";

const AccountPage = () => {
  const { status, refetchUser } = useUser();

  switch (status) {
    case "pending":
      return <Loader />;

    case "error":
      return (
        <section className="account">
          <div className="account__error">
            <h2 className="account__error-title">Ошибка загрузки</h2>
            <p className="account__error-message">
              Не удалось загрузить данные пользователя. Пожалуйста, попробуйте еще раз.
            </p>
            <Button
              kind="primary"
              type="button"
              onClick={() => refetchUser()}
              className="account__retry-btn"
            >
              Попробовать снова
            </Button>
          </div>
        </section>
      );

    case "success":
      return (
        <section className="account">
          <div className="account__info">
            <h2 className="account__title">Мой аккаунт</h2>

            <nav className="account__nav">
              <ul className="account__nav-list">
                <li className="account__nav-item">

                  <NavLink
                    to="/profile"
                    end
                    className={({ isActive }) =>
                      `account__nav-link ${isActive ? "account__nav-link--active" : ""}`
                    }>
                    <IconFavorite
                      width={24}
                      height={24}
                      className="account__nav-icon" />
                    <span className="account__nav-text account__nav-text--desktop">Избранные фильмы</span>
                    <span className="account__nav-text account__nav-text--mobile">Избранное</span>
                  </NavLink>
                </li>
                <li className="account__nav-item">
                  <NavLink
                    to="/profile/settings"
                    className={({ isActive }) =>
                      `account__nav-link ${isActive ? "account__nav-link--active" : ""}`
                    }
                  >
                    <IconUser
                      width={24}
                      height={24}
                      className="account__nav-icon" />
                    <span className="account__nav-text account__nav-text--desktop">Настройка аккаунта</span>
                    <span className="account__nav-text account__nav-text--mobile">Настройки</span>
                  </NavLink>
                </li>
              </ul>
            </nav>

            <div className="account__content">
              <Outlet />
            </div>
          </div>
        </section>
      );
  }
};

export default AccountPage;
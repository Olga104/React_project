import { FC, ReactNode } from "react";
import Header from "../Header/Header";
import "./Layout.css";
import { Footer } from "../Footer/Footer";

interface ILayoutProps {
  children: ReactNode;
};

export const Layout: FC<ILayoutProps> = ({ children }) => {
  return (
    <div className="layout">
      <Header />
      <main>
        <h1 className="visually-hidden">Стриминговый сервис "Маруся"</h1>
        <div className="container">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  )
}
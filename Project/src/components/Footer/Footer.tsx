import { FC } from "react";
import IconVk from "../../../assets/svg/icon-vk.svg?react";
import IconYoutube from "../../../assets/svg/icon-youtube.svg?react";
import IconOk from "../../../assets/svg/icon-ok.svg?react";
import IconTelegram from "../../../assets/svg/icon-telegram.svg?react";
import "./Footer.css"

export interface FooterProps { }

export const Footer: FC<FooterProps> = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__wrapper">
          <a href="#" className="footer__link">
            <IconVk />
          </a>
          <a href="#" className="footer__link">
            <IconYoutube />
          </a>
          <a href="#" className="footer__link">
            <IconOk />
          </a>
          <a href="#" className="footer__link">
            <IconTelegram />
          </a>
        </div>
      </div>
    </footer>
  )
}
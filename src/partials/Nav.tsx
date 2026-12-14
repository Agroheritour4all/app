import { NavLink, Link } from "react-router";
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import "./Nav.css";

export default function Nav() {

  const { t, i18n } = useTranslation();

  const currentLanguage = i18next.resolvedLanguage;

  function changeLanguage() {
    i18n.changeLanguage(currentLanguage === "el" ? "en" : "el");
  }

  return (
    <nav id="navigation">

      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? "active" : ""
        }
      >
        <button className="btn-white-sm">{t('home')}</button>
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive ? "active" : ""
        }
      >
        <button className="btn-white-sm">{t('about')}</button>
      </NavLink>

      <button
        className="btn-white-sm !font-light !px-4"
        id="lang-switcher"
        onClick={changeLanguage}>{currentLanguage === "el" ? "English" : "Ελληνικά"}
      </button>

    </nav>
  )

}
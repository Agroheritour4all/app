import { NavLink } from "react-router";
import { useTranslation } from 'react-i18next';
import "./Nav.css";

export default function Nav() {

  const { t } = useTranslation();

  const isMenuItemActive = ({ isActive }) => isActive ? "active" : "";

  return (
    <nav id="navigation" className="">

      <NavLink
        to="/"
        className={isMenuItemActive}
      >
        <button className="btn-white-sm">{t('home')}</button>
      </NavLink>

      <NavLink
        to="/"
        className={isMenuItemActive}
      >
        <button className="btn-white-sm">{t('guides')}</button>
      </NavLink>

      <NavLink
        to="/about"
        className={isMenuItemActive}
      >
        <button className="btn-white-sm">{t('about')}</button>
      </NavLink>

    </nav>
  )

}
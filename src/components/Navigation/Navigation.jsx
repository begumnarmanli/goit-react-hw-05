import { NavLink } from "react-router-dom";
import clsx from "clsx";
import style from "./Navigation.module.css";

const buildClassName = ({ isActive }) => {
  return clsx(style.link, isActive && style.activeLink);
};

function Navigation() {
  return (
    <nav className={style.navigation}>
      <NavLink to="/" className={buildClassName}>
        Home
      </NavLink>
      <NavLink to="/movies" className={buildClassName}>
        Movies
      </NavLink>
    </nav>
  );
}

export default Navigation;

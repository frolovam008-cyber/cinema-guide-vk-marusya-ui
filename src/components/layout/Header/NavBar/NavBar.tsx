import { NavLink } from "react-router-dom";
import { GenresIcon } from "../../../../shared/ui/icons";
import "../NavBar/NavBar.scss";

const NavBar = () => {
  return (
    <nav className="nav">
      <NavLink
        to="/"
        className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}
      >
        <span className="nav__main">Главная</span>
      </NavLink>

      <NavLink
        to="/genres"
        className={({ isActive }) => `nav__link ${isActive ? "active" : ""}`}
      >
        <GenresIcon className="nav__genres-icon" />
        <span className="nav__genres">Жанры</span>
      </NavLink>
    </nav>
  );
};

export default NavBar;

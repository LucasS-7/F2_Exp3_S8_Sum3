import { NavLink } from "react-router-dom";
import { usePlan } from "../hooks/usePlan";

function claseEnlace({ isActive }) {
  return isActive ? "enlace activo" : "enlace";
}

function Header() {
  const { plan } = usePlan();

  return (
    <header className="header">
      <div className="header-contenido">
        <span className="logo">
          FITNESS <span>DOUC</span>
        </span>

        <nav aria-label="Menú principal">
          <NavLink to="/" end className={claseEnlace} data-cy="nav-entrenamientos">
            Entrenamientos
          </NavLink>
          <NavLink to="/mi-plan" className={claseEnlace} data-cy="nav-plan">
            Mi plan ({plan.length})
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;

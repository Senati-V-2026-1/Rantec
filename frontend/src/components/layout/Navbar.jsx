import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { usuario, logout } = useAuth();
  const location = useLocation();

  return (
    <nav className="navbar">
      <h1 className="navbar-brand">
        Rantec<span>.</span>
      </h1>

      <ul className="navbar-menu">
        <li>
          <Link
            to="/"
            className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/productos"
            className={`navbar-link ${location.pathname === '/productos' ? 'active' : ''}`}
          >
            Productos
          </Link>
        </li>
        <li>
          <Link
            to="/ventas"
            className={`navbar-link ${location.pathname === '/ventas' ? 'active' : ''}`}
          >
            Ventas
          </Link>
        </li>
        <li>
          <Link
            to="/categorias"
            className={`navbar-link ${location.pathname === '/categorias' ? 'active' : ''}`}
          >
            Categorías
          </Link>
        </li>
      </ul>

      <div className="navbar-user">
        <span className="navbar-user-name">{usuario?.nombre}</span>
        <button onClick={logout} className="btn btn-ghost btn-sm">
          Salir
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
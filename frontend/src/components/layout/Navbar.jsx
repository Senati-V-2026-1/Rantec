import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const { usuario, logout } = useAuth();

  return (
    <nav style={{ background: "#333", padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <h2 style={{ color: "white", margin: 0 }}>Rantec</h2>
      <ul style={{ listStyle: "none", display: "flex", gap: "20px", margin: 0 }}>
        <li><Link to="/" style={{ color: "white" }}>Dashboard</Link></li>
        <li><Link to="/productos" style={{ color: "white" }}>Productos</Link></li>
        <li><Link to="/ventas" style={{ color: "white" }}>Ventas</Link></li>
        <li><Link to="/categorias" style={{ color: "white" }}>Categorías</Link></li>
      </ul>
      <span style={{ color: "white" }}>
        {usuario?.nombre} — <button onClick={logout} style={{ cursor: "pointer" }}>Salir</button>
      </span>
    </nav>
  );
}

export default Navbar;
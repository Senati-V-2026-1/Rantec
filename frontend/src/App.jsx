import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/layout/Navbar";
import Dashboard from "./pages/Dashboard/Dashboard";
import Productos from "./pages/Productos/Productos";
import Ventas from "./pages/Ventas/Ventas";
import Categorias from "./pages/Categorias/Categorias";
import Login from "./pages/Login/Login";

function RutaProtegida({ children }) {
  const { usuario } = useAuth();
  return usuario ? children : <Navigate to="/login" />;
}

function App() {
  const { usuario } = useAuth();

  return (
    <BrowserRouter>
      {usuario && <Navbar />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<RutaProtegida><Dashboard /></RutaProtegida>} />
        <Route path="/productos" element={<RutaProtegida><Productos /></RutaProtegida>} />
        <Route path="/ventas" element={<RutaProtegida><Ventas /></RutaProtegida>} />
        <Route path="/categorias" element={<RutaProtegida><Categorias /></RutaProtegida>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Notes from './pages/Notes'
import Login from './pages/login/Login'
import Cadastro from './pages/login/Cadastro'

function RotaPrivada({ children }) {
    const token = localStorage.getItem('token')

    return token ? children : <Navigate to="/login" replace />
}

export default function App() {
    const { pathname } = useLocation();
    const rotasPublicas = ["/login", "/cadastro"];
    const mostrarNavbar = !rotasPublicas.includes(pathname);

    return (
        <>
            {mostrarNavbar && <Navbar />}
            <Routes>
                <Route path="/" element={<RotaPrivada><Home /></RotaPrivada>} />
                <Route path="/anotacoes" element={<RotaPrivada><Notes /></RotaPrivada>} />

                <Route path="/login" element={<Login />} />
                <Route path="/cadastro" element={<Cadastro />} />
            </Routes>
        </>
    )
}
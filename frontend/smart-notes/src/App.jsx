import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Notes from './pages/Notes'
import Login from './pages/login/Login'
import Cadastro from './pages/login/Cadastro'

export default function App() {
    const { pathname } = useLocation();
    const rotasPublicas = ["/login", "/cadastro"];
    const mostrarNavbar = !rotasPublicas.includes(pathname);

    return (
        <>
            {mostrarNavbar && <Navbar />}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/anotacoes" element={<Notes />} />

                <Route path="/login" element={<Login />} />
                <Route path="/cadastro" element={<Cadastro />} />
            </Routes>
        </>
    )
}
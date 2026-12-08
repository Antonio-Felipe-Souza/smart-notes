import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import styles from './Navbar.module.css'
import logo from '../assets/logo.png'

export default function Navbar() {
  const navigate = useNavigate()

  function sair() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  return (
    <header className={styles.navbar}>
      <Link to="/" className={styles.logoLink}>
        <img src={logo} alt="" width={30} height={30} />
        <span className={styles.brand}>Smart Notes</span>
      </Link>

      <nav>
        <NavLink
          to="/"
          end
          className={({ isActive }) => isActive ? styles.active : ''}
        >
          Início
        </NavLink>

        <NavLink
          to="/anotacoes"
          className={({ isActive }) => isActive ? styles.active : ''}
        >
          Anotações
        </NavLink>

        <span className={styles.divider} aria-hidden="true" />

        <button type="button" className={styles.logout} onClick={sair}>
          <LogOut size={16} aria-hidden="true" />
          Sair
        </button>
      </nav>
    </header>
  )
}
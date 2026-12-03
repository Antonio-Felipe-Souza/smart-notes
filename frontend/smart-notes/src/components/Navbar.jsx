
import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <img src={logo} width={30} height={30}/>
      <span className={styles.brand}>Smart Notes</span>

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
      </nav>
    </header>
  )
}

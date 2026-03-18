import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'

const links = [
  { label: 'Home', path: '/' },
  { label: 'Info', path: '/info' },
  { label: 'Poules', path: '/poules' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const goto = (path) => {
    navigate(path)
    setOpen(false)
  }

  return (
    <header className={styles.header}>
      <span className={styles.logo}>Vista Kartrace 2024</span>
      <button
        className={styles.menuIcon}
        onClick={() => setOpen(o => !o)}
        aria-label="Menu"
      >
        &#9776;
      </button>
      <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
        {links.map(link => (
          <button
            key={link.path}
            onClick={() => goto(link.path)}
            className={`${styles.navLink} ${location.pathname === link.path ? styles.active : ''}`}
          >
            {link.label}
          </button>
        ))}
      </nav>
    </header>
  )
}

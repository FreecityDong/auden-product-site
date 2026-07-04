import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navItems } from '../data/siteContent'

function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="返回 Auden 首页" onClick={() => setOpen(false)}>
        <span className="brand-mark" aria-hidden="true">A</span>
        <span>Auden</span>
      </Link>
      <button
        className="nav-toggle"
        type="button"
        aria-label="打开导航"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span />
        <span />
      </button>
      <nav className={`site-nav ${open ? 'is-open' : ''}`} aria-label="主导航">
        {navItems.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => (isActive ? 'active' : undefined)}
            onClick={() => setOpen(false)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Header

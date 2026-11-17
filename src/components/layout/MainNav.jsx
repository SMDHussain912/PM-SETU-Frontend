import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { PRIMARY_NAV } from '../../config/navigation'
import { useI18n } from '../../hooks/useI18n'
import { useAuth } from '../../context/AuthProvider'
import './MainNav.css'

const MainNav = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useI18n()
  const { isAuthenticated, hasRole } = useAuth()
  const canOpenAdmin = hasRole(['super_admin', 'state_pmu_admin', 'det_content_admin', 'approving_authority'])

  const navItems = [
    ...PRIMARY_NAV,
    ...(canOpenAdmin ? [{ to: '/admin', label: 'Administration', i18nKey: 'nav.admin' }] : []),
    ...(isAuthenticated ? [
      { to: '/workspace', label: 'My workspace', i18nKey: 'nav.workspace' },
      { to: isAuthenticated ? '/official' : '/login', label: isAuthenticated ? 'Official workspace' : 'Official login', i18nKey: 'nav.official' },
    ] : []),
  ]

  const toggleDrawer = () => setIsOpen(!isOpen)

  return (
    <nav className="main-nav" aria-label="Primary">
      <button
        className="main-nav__menu-toggle"
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
        onClick={toggleDrawer}
      >
        <span className="main-nav__menu-icon" aria-hidden="true"></span>
      </button>

      <ul className={`main-nav__list ${isOpen ? 'is-open' : ''}`} role="navigation">
        {navItems.map((item, idx) => (
          <li key={item.to || idx} className="main-nav__item">
            <NavLink
              to={item.to}
              end={item.end}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => isActive ? 'main-nav__link is-active' : 'main-nav__link'}
            >
              {item.i18nKey ? t(item.i18nKey) : item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default MainNav

import { NavLink } from 'react-router-dom'
import { useShelter } from '../store/ShelterStore'

export default function Header() {
  const { staffMode, setStaffMode } = useShelter()

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Основное меню">
        <NavLink to="/" end>
          Каталог
        </NavLink>
        <NavLink to="/my">Мои заявки</NavLink>
        <NavLink to="/admin">Сотрудник</NavLink>
      </nav>
      <label className="staff-toggle">
        <input
          type="checkbox"
          checked={staffMode}
          onChange={(event) => setStaffMode(event.target.checked)}
        />
        Режим сотрудника
      </label>
    </header>
  )
}

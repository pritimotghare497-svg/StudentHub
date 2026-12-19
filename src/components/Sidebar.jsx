
import { useNavigate, useLocation } from 'react-router-dom'
import './Sidebar.css'

function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <aside className="sidebar">
      <h3>Menu</h3>

      <ul>
        <li
          className={location.pathname === '/dashboard' ? 'active' : ''}
          onClick={() => navigate('/dashboard')}
        >
          Dashboard
        </li>

        <li
          className={location.pathname === '/students' ? 'active' : ''}
          onClick={() => navigate('/students')}
        >
          Students
        </li>

        <li
          className={location.pathname === '/students/add' ? 'active' : ''}
          onClick={() => navigate('/students/add')}
        >
          Add Student
        </li>

        <li
          className={location.pathname === '/settings' ? 'active' : ''}
          onClick={() => navigate('/settings')}
        >
          Settings
        </li>
      </ul>
    </aside>
  )
}

export default Sidebar


import './Sidebar.css'

function Sidebar({ setActivePage }) {
  return (
    <aside className="sidebar">
      <h3>Menu</h3>

      <ul>
        <li onClick={() => setActivePage('dashboard')}>
          Dashboard
        </li>

        <li onClick={() => setActivePage('students')}>
          Students
        </li>

        <li>Add Student</li>
        <li>Settings</li>
      </ul>
    </aside>
  )
}

export default Sidebar

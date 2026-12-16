
import './Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Welcome to StudentHub</p>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Students</h3>
          <h2>250</h2>
        </div>

        <div className="card">
          <h3>Active Students</h3>
          <h2>200</h2>
        </div>

        <div className="card">
          <h3>Inactive Students</h3>
          <h2>30</h2>
        </div>

        <div className="card">
          <h3>New Admissions</h3>
          <h2>20</h2>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

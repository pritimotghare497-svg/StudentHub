
import './Dashboard.css'

function Dashboard({ students }) {

  const totalStudents = students.length

  const activeStudents = students.filter(
    (student) => student.status === 'Active'
  ).length

  const inactiveStudents = students.filter(
    (student) => student.status === 'Inactive'
  ).length

  const newAdmissions = totalStudents

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Welcome to StudentHub</p>

      <div className="dashboard-cards">

        <div className="card">
          <h3>Total Students</h3>
          <h2>{totalStudents}</h2>
        </div>

        <div className="card">
          <h3>Active Students</h3>
          <h2>{activeStudents}</h2>
        </div>

        <div className="card">
          <h3>Inactive Students</h3>
          <h2>{inactiveStudents}</h2>
        </div>

        <div className="card">
          <h3>New Admissions</h3>
          <h2>{newAdmissions}</h2>
        </div>

      </div>
    </div>
  )
}

export default Dashboard

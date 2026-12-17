
import { useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Students from './pages/Students'

function App() {
  const [activePage, setActivePage] = useState('dashboard')

  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'Rahul Sharma',
      email: 'rahul@gmail.com',
      phone: '9876543210',
      course: 'Java',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Priya Patil',
      email: 'priya@gmail.com',
      phone: '9876543211',
      course: 'Python',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Amit Verma',
      email: 'amit@gmail.com',
      phone: '9876543212',
      course: 'React',
      status: 'Inactive'
    }
  ])

  return (
    <div>
      <Navbar />

      <div className="app-layout">
        <Sidebar setActivePage={setActivePage} />

        {activePage === 'dashboard' && (
          <Dashboard students={students} />
        )}

        {activePage === 'students' && (
          <Students
            students={students}
            setStudents={setStudents}
          />
        )}
      </div>
    </div>
  )
}

export default App

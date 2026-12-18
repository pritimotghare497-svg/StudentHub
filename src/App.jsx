
import { useState, useEffect } from 'react'
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate
} from 'react-router-dom'

import './App.css'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Students from './pages/Students'

function App() {

  // Load saved students from LocalStorage
  const [students, setStudents] = useState(() => {

    try {
      const savedStudents = localStorage.getItem('studenthub_students')

      if (savedStudents !== null) {
        return JSON.parse(savedStudents)
      }

    } catch (error) {
      console.error('Error loading students:', error)
    }

    // Default students for the first visit
    return [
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
    ]
  })

  // Save students whenever the data changes
  useEffect(() => {
    localStorage.setItem(
      'studenthub_students',
      JSON.stringify(students)
    )
  }, [students])

  return (
    <AppLayout
      students={students}
      setStudents={setStudents}
    />
  )
}

function AppLayout({ students, setStudents }) {

  const location = useLocation()
  const navigate = useNavigate()

  const showForm = location.pathname === '/students/add'

  function handleFormVisibility(shouldShow) {
    navigate(shouldShow ? '/students/add' : '/students')
  }

  return (
    <div>
      <Navbar />

      <div className="app-layout">

        <Sidebar />

        <Routes>

          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard students={students} />}
          />

          <Route
            path="/students"
            element={
              <Students
                key="/students"
                students={students}
                setStudents={setStudents}
                showForm={false}
                setShowForm={handleFormVisibility}
              />
            }
          />

          <Route
            path="/students/add"
            element={
              <Students
                key="/students/add"
                students={students}
                setStudents={setStudents}
                showForm={true}
                setShowForm={handleFormVisibility}
              />
            }
          />

          <Route
            path="*"
            element={<Navigate to="/dashboard" replace />}
          />

        </Routes>

      </div>
    </div>
  )
}

export default App

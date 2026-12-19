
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
import Settings from './pages/Settings'
import ProfileSettings from './pages/ProfileSettings'
import InstituteSettings from './pages/InstituteSettings'
import PreferencesSettings from './pages/PreferencesSettings'

function App() {

  // Load saved students
  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem('studenthub_students')

      if (savedStudents !== null) {
        return JSON.parse(savedStudents)
      }
    } catch (error) {
      console.error('Error loading students:', error)
    }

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

  // Load saved theme
  const [theme, setTheme] = useState(() => {
    try {
      const savedPreferences = localStorage.getItem('studenthub_preferences')

      if (savedPreferences) {
        const preferences = JSON.parse(savedPreferences)
        return preferences.theme || 'Light'
      }
    } catch (error) {
      console.error('Error loading theme:', error)
    }

    return 'Light'
  })

  // Save students
  useEffect(() => {
    localStorage.setItem(
      'studenthub_students',
      JSON.stringify(students)
    )
  }, [students])

  // Apply theme to entire application
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      theme.toLowerCase()
    )
  }, [theme])

  return (
    <AppLayout
      students={students}
      setStudents={setStudents}
      theme={theme}
      setTheme={setTheme}
    />
  )
}

function AppLayout({ students, setStudents, theme, setTheme }) {

  const navigate = useNavigate()

  function handleFormVisibility(shouldShow) {
    navigate(shouldShow ? '/students/add' : '/students')
  }

  return (
    <div className="app-container">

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
            path="/settings"
            element={<Settings />}
          />

          <Route
            path="/settings/profile"
            element={<ProfileSettings />}
          />

          <Route
            path="/settings/institute"
            element={<InstituteSettings />}
          />

          <Route
            path="/settings/preferences"
            element={
              <PreferencesSettings
                theme={theme}
                setTheme={setTheme}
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

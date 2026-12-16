
import { useState } from 'react'
import './App.css' 

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Students from './pages/Students'

function App() {
  const [activePage, setActivePage] = useState('dashboard')

  return (
    <div>
      <Navbar />

      <div className="app-layout">
        <Sidebar setActivePage={setActivePage} />

        {activePage === 'dashboard' && <Dashboard />}
        {activePage === 'students' && <Students />}
      </div>
    </div>
  )
}

export default App

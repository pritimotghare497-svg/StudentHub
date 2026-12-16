
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  return (
    <div>
      <Navbar />

      <div className="app-layout">
        <Sidebar />
        <Dashboard />
      </div>
    </div>
  )
}

export default App

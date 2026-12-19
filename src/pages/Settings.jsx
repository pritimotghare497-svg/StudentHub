
import { useNavigate } from 'react-router-dom'

function Settings() {

  const navigate = useNavigate()

  return (
    <div className="settings-page">

      <div className="settings-header">
        <h2>Settings</h2>
        <p>Manage your application settings here.</p>
      </div>

      <div className="settings-content">

        <div
          className="settings-card"
          onClick={() => navigate('/settings/profile')}
        >
          <h3>Profile Settings</h3>
          <p>Manage your personal profile information.</p>
        </div>

        <div
          className="settings-card"
          onClick={() => navigate('/settings/institute')}
        >
          <h3>Institute Information</h3>
          <p>Manage your institute details and information.</p>
        </div>

        <div
          className="settings-card"
          onClick={() => navigate('/settings/preferences')}
        >
          <h3>Application Preferences</h3>
          <p>Customize your application preferences.</p>
        </div>

      </div>

    </div>
  )
}

export default Settings


import { useState, useEffect } from 'react'

function PreferencesSettings({ theme, setTheme }) {

  const [preferences, setPreferences] = useState({
    theme: theme,
    notifications: 'Enabled',
    language: 'English'
  })

  const [message, setMessage] = useState('')

  // Load saved preferences
  useEffect(() => {
    try {
      const savedPreferences = localStorage.getItem(
        'studenthub_preferences'
      )

      if (savedPreferences) {
        const parsedPreferences = JSON.parse(savedPreferences)

        setPreferences({
          theme: parsedPreferences.theme || theme,
          notifications: parsedPreferences.notifications || 'Enabled',
          language: parsedPreferences.language || 'English'
        })
      }
    } catch (error) {
      console.error('Error loading preferences:', error)
    }
  }, [])

  // Handle preference changes
  function handleChange(e) {
    const { name, value } = e.target

    setPreferences(prev => ({
      ...prev,
      [name]: value
    }))

    // Apply theme immediately
    if (name === 'theme') {
      setTheme(value)
    }

    setMessage('')
  }

  // Save preferences
  function handleSave(e) {
    e.preventDefault()

    localStorage.setItem(
      'studenthub_preferences',
      JSON.stringify(preferences)
    )

    setMessage('Preferences saved successfully!')
  }

  return (
    <div className="settings-page">

      <div className="settings-header">
        <h2>Application Preferences</h2>
        <p>Customize your StudentHub application preferences.</p>
      </div>

      <div className="settings-card">

        <h3>General Preferences</h3>

        <form className="preferences-form" onSubmit={handleSave}>

          <div className="preference-group">
            <div>
              <h4>Theme</h4>
              <p>Choose your application appearance.</p>
            </div>

            <select
              name="theme"
              value={preferences.theme}
              onChange={handleChange}
            >
              <option value="Light">Light</option>
              <option value="Dark">Dark</option>
            </select>
          </div>

          <div className="preference-group">
            <div>
              <h4>Notifications</h4>
              <p>Enable or disable application notifications.</p>
            </div>

            <select
              name="notifications"
              value={preferences.notifications}
              onChange={handleChange}
            >
              <option value="Enabled">Enabled</option>
              <option value="Disabled">Disabled</option>
            </select>
          </div>

          <div className="preference-group">
            <div>
              <h4>Language</h4>
              <p>Select your preferred language.</p>
            </div>

            <select
              name="language"
              value={preferences.language}
              onChange={handleChange}
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          <button type="submit" className="save-button">
            Save Changes
          </button>

          {message && (
            <p className="success-message">{message}</p>
          )}

        </form>

      </div>

    </div>
  )
}

export default PreferencesSettings

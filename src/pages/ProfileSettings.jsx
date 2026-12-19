
import { useState, useEffect } from 'react'

function ProfileSettings() {

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: ''
  })

  const [message, setMessage] = useState('')

  // Load saved profile data
  useEffect(() => {
    const savedProfile = localStorage.getItem('studenthub_profile')

    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile))
      } catch (error) {
        console.error('Error loading profile:', error)
      }
    }
  }, [])

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target

    setProfile({
      ...profile,
      [name]: value
    })

    setMessage('')
  }

  // Save profile data
  function handleSave(e) {
    e.preventDefault()

    localStorage.setItem(
      'studenthub_profile',
      JSON.stringify(profile)
    )

    setMessage('Profile updated successfully!')
  }

  return (
    <div className="settings-page">

      <div className="settings-header">
        <h2>Profile Settings</h2>
        <p>Manage your personal profile information.</p>
      </div>

      <div className="settings-card">

        <h3>Personal Information</h3>

        <form className="profile-form" onSubmit={handleSave}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={profile.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={profile.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={profile.phone}
              onChange={handleChange}
              required
            />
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

export default ProfileSettings


import { useState, useEffect } from 'react'

function InstituteSettings() {

  const [institute, setInstitute] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const [message, setMessage] = useState('')

  // Load saved institute information
  useEffect(() => {
    const savedInstitute = localStorage.getItem(
      'studenthub_institute'
    )

    if (savedInstitute) {
      try {
        setInstitute(JSON.parse(savedInstitute))
      } catch (error) {
        console.error('Error loading institute information:', error)
      }
    }
  }, [])

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target

    setInstitute({
      ...institute,
      [name]: value
    })

    setMessage('')
  }

  // Save institute information
  function handleSave(e) {
    e.preventDefault()

    localStorage.setItem(
      'studenthub_institute',
      JSON.stringify(institute)
    )

    setMessage('Institute information saved successfully!')
  }

  return (
    <div className="settings-page">

      <div className="settings-header">
        <h2>Institute Information</h2>
        <p>Manage your institute details and information.</p>
      </div>

      <div className="settings-card">

        <h3>Institute Details</h3>

        <form className="profile-form" onSubmit={handleSave}>

          <div className="form-group">
            <label>Institute Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter institute name"
              value={institute.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Institute Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter institute email"
              value={institute.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Contact Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter contact number"
              value={institute.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Institute Address</label>
            <textarea
              name="address"
              placeholder="Enter institute address"
              rows="4"
              value={institute.address}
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

export default InstituteSettings

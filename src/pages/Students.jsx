
import { useState } from 'react'
import './Students.css'

function Students({
  students,
  setStudents,
  showForm,
  setShowForm
}) {

  const [searchTerm, setSearchTerm] = useState('')
  const [editingStudentId, setEditingStudentId] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    status: 'Active'
  })

  function handleInputChange(e) {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  function handleAddStudent(e) {
    e.preventDefault()

    const newStudent = {
      id: Date.now(),
      ...formData
    }

    setStudents(prevStudents => [...prevStudents, newStudent])

    resetForm()
  }

  function handleEditStudent(student) {
    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      course: student.course,
      status: student.status
    })

    setEditingStudentId(student.id)
    setShowForm(true)
  }

  function handleUpdateStudent(e) {
    e.preventDefault()

    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === editingStudentId
          ? { ...student, ...formData }
          : student
      )
    )

    resetForm()
  }

  function resetForm() {
    setFormData({
      name: '',
      email: '',
      phone: '',
      course: '',
      status: 'Active'
    })

    setEditingStudentId(null)
    setShowForm(false)
  }

  function handleDeleteStudent(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    )

    if (confirmDelete) {
      setStudents(prevStudents =>
        prevStudents.filter(student => student.id !== id)
      )
    }
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.course.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="students-page">

      <div className="students-header">
        <div>
          <h1>Students</h1>
          <p>Manage all institute students here.</p>
        </div>

        <button
          className="add-student-btn"
          onClick={() => {
            setFormData({
              name: '',
              email: '',
              phone: '',
              course: '',
              status: 'Active'
            })

            setEditingStudentId(null)
            setShowForm(true)
          }}
        >
          + Add Student
        </button>
      </div>

      {showForm && (
        <div className="student-form-container">

          <h2>
            {editingStudentId ? 'Edit Student' : 'Add New Student'}
          </h2>

          <form onSubmit={
            editingStudentId
              ? handleUpdateStudent
              : handleAddStudent
          }>

            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleInputChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleInputChange}
              required
            />

            <select
              name="course"
              value={formData.course}
              onChange={handleInputChange}
              required
            >
              <option value="">Select Course</option>
              <option value="Java">Java</option>
              <option value="Python">Python</option>
              <option value="React">React</option>
              <option value="C++">C++</option>
            </select>

            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <button type="submit">
              {editingStudentId ? 'Update Student' : 'Save Student'}
            </button>

            <button
              type="button"
              onClick={resetForm}
            >
              Cancel
            </button>

          </form>
        </div>
      )}

      <div className="students-toolbar">
        <input
          type="text"
          placeholder="Search students..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="students-table-container">

        <table className="students-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.course}</td>
                  <td>{student.status}</td>

                  <td>
                    <button
                      onClick={() => handleEditStudent(student)}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteStudent(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No students found.</td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  )
}

export default Students

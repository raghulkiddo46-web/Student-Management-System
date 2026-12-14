
import { useState, useEffect } from 'react'

function StudentForm({
  onAddStudent,
  editingStudent,
  onUpdateStudent
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [year, setYear] = useState('')

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name)
      setEmail(editingStudent.email)
      setDepartment(editingStudent.department)
      setYear(editingStudent.year)
    }
  }, [editingStudent])

  const handleSubmit = (e) => {
    e.preventDefault()

    const student = {
      id: editingStudent ? editingStudent.id : Date.now(),
      name,
      email,
      department,
      year
    }

    if (editingStudent) {
      onUpdateStudent(student)
    } else {
      onAddStudent(student)
    }

    setName('')
    setEmail('')
    setDepartment('')
    setYear('')
  }

  return (
    <div className="form-container">
      <h2>
        {editingStudent ? 'Edit Student' : 'Student Registration'}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />

        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        >
          <option value="">Select Year</option>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>

        <button type="submit">
          {editingStudent ? 'Update Student' : 'Register Student'}
        </button>
      </form>
    </div>
  )
}

export default StudentForm
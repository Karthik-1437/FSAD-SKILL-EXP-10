import React, { useState } from 'react'

export default function StudentManager() {
  const initialStudents = [
    { id: 'S001', name: 'Alice Johnson', course: 'Mathematics' },
    { id: 'S002', name: 'Bob Smith', course: 'Physics' },
    { id: 'S003', name: 'Clara Lee', course: 'Chemistry' },
    { id: 'S004', name: 'David Kim', course: 'Biology' },
    { id: 'S005', name: 'Eva Brown', course: 'Computer Science' }
  ]

  const [students, setStudents] = useState(initialStudents)
  const [newStudent, setNewStudent] = useState({ id: '', name: '', course: '' })

  function handleChange(e) {
    const { name, value } = e.target
    setNewStudent(prev => ({ ...prev, [name]: value }))
  }

  function addStudent() {
    if (!newStudent.id.trim() || !newStudent.name.trim() || !newStudent.course.trim()) {
      alert('Please fill all fields')
      return
    }
    // Prevent duplicate id
    if (students.some(s => s.id === newStudent.id.trim())) {
      alert('Student with this ID already exists')
      return
    }
    setStudents(prev => [...prev, { ...newStudent, id: newStudent.id.trim() }])
    setNewStudent({ id: '', name: '', course: '' })
  }

  function deleteStudent(id) {
    setStudents(prev => prev.filter(s => s.id !== id))
  }

  return (
    <div className="student-manager">
      <div className="form-row">
        <label>
          ID
          <input name="id" value={newStudent.id} onChange={handleChange} placeholder="S006" />
        </label>
        <label>
          Name
          <input name="name" value={newStudent.name} onChange={handleChange} placeholder="Full name" />
        </label>
        <label>
          Course
          <input name="course" value={newStudent.course} onChange={handleChange} placeholder="Course" />
        </label>
        <button className="add-btn" onClick={addStudent}>Add Student</button>
      </div>

      {students.length === 0 ? (
        <p className="empty">No students available</p>
      ) : (
        <table className="students-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td>
                  <button className="del-btn" onClick={() => deleteStudent(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

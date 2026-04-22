import { useState } from 'react'

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('')
  const [score, setScore] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || score === '') return

    onAddStudent(name, score)
    setName('')
    setScore('')
  }

  return (
    <form className="add-student-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input 
          type="text" 
          className="form-input" 
          placeholder="Student Name..." 
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input 
          type="number" 
          className="form-input" 
          placeholder="Score (0-100)" 
          value={score}
          onChange={(e) => setScore(e.target.value)}
          min="0"
          max="100"
          required
        />
      </div>
      <button type="submit" className="add-btn">
        Add Student
      </button>
    </form>
  )
}

export default AddStudentForm

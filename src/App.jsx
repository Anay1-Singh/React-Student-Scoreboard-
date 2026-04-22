import { useState } from 'react'
import Header from './components/Header'
import AddStudentForm from './components/AddStudentForm'
import StudentTable from './components/StudentTable'

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Smith', score: 85 },
    { id: 2, name: 'Bob Johnson', score: 32 },
    { id: 3, name: 'Charlie Williams', score: 90 },
    { id: 4, name: 'Diana King', score: 40 },
  ])

  const handleUpdateScore = (id, newScore) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id ? { ...student, score: newScore } : student
      )
    )
  }

  const handleAddStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name,
      score: Number(score)
    }
    setStudents((prev) => [...prev, newStudent])
  }

  return (
    <div className="app-container">
      <Header />
      <AddStudentForm onAddStudent={handleAddStudent} />
      <StudentTable students={students} onUpdateScore={handleUpdateScore} />
    </div>
  )
}

export default App

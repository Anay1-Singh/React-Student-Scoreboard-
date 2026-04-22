import StudentRow from './StudentRow'

function StudentTable({ students, onUpdateScore }) {
  if (students.length === 0) {
    return <div className="empty-state">No students found. Add one above!</div>
  }

  return (
    <div className="table-container">
      <table className="student-table">
        <thead>
          <tr>
            <th>Student Name</th>
            <th style={{ textAlign: 'center' }}>Score</th>
            <th style={{ textAlign: 'center' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <StudentRow 
              key={student.id} 
              student={student} 
              onUpdateScore={onUpdateScore} 
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StudentTable

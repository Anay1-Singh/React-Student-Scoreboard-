function StudentRow({ student, onUpdateScore }) {
  const isPass = student.score >= 40

  const handleChange = (e) => {
    let value = parseInt(e.target.value, 10)
    if (isNaN(value)) value = 0
    onUpdateScore(student.id, value)
  }

  return (
    <tr className="student-row">
      <td className="student-name">{student.name}</td>
      <td style={{ textAlign: 'center' }}>
        <input 
          type="number" 
          className="score-input"
          value={student.score} 
          onChange={handleChange}
          min="0"
          max="100"
        />
      </td>
      <td style={{ textAlign: 'center' }}>
        <span className={`status-badge ${isPass ? 'pass' : 'fail'}`}>
          {isPass ? 'Pass' : 'Fail'}
        </span>
      </td>
    </tr>
  )
}

export default StudentRow

import { useSelector, useDispatch } from 'react-redux'
import { deleteStudent, toggleStatus } from './StudentSlice'

export default function StudentList() {
  const students = useSelector(state => state.students)
  const dispatch = useDispatch()

  return (
    <div className="student-list">
      {students.map(s => (
        <div key={s.id} className={`student ${s.passed ? 'passed' : 'failed'}`}>
          <h3>{s.name}</h3>
          <p>Nilai: {s.score}</p>
          <p>Status: {s.passed ? "Lulus ✅" : "Belum Lulus ❌"}</p>
          <button onClick={() => dispatch(toggleStatus(s.id))}>
            Ubah Status
          </button>
          <button onClick={() => dispatch(deleteStudent(s.id))}>
            Hapus
          </button>
        </div>
      ))}
    </div>
  )
}

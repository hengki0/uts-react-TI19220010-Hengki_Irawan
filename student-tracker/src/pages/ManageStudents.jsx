import StudentForm from '../features/students/StudentForm'
import StudentList from '../features/students/StudentList'

export default function ManageStudents() {
  return (
    <div>
      <h2>Kelola Data Siswa</h2>
      <StudentForm />
      <StudentList />
    </div>
  )
}

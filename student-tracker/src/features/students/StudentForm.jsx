import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addStudent } from './StudentSlice'

export default function StudentForm() {
  const [name, setName] = useState('')
  const [score, setScore] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = e => {
    e.preventDefault()
    if (name.trim() && score) {
      dispatch(addStudent({ name, score: parseInt(score) }))
      setName('')
      setScore('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Nama siswa" />
      <input value={score} onChange={e => setScore(e.target.value)} type="number" placeholder="Nilai" />
      <button type="submit">Tambah</button>
    </form>
  )
}

import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Student Tracker</h2>
      <ul>
        <li><Link to="/">Beranda</Link></li>
        <li><Link to="/manage">Kelola Siswa</Link></li>
        <li><Link to="/about">Tentang</Link></li>
      </ul>
    </nav>
  )
}

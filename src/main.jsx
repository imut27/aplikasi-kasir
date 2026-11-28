// Mengimpor StrictMode untuk membantu menemukan masalah React.
import { StrictMode } from 'react'
// Mengimpor createRoot untuk membuat area render React.
import { createRoot } from 'react-dom/client'
// Mengimpor CSS global aplikasi.
import './index.css'
// Mengimpor komponen utama aplikasi.
import App from './App.jsx'

// Membuat root React pada elemen HTML dengan id root.
createRoot(document.getElementById('root')).render(
  // Mengaktifkan pemeriksaan tambahan pada mode pengembangan.
  <StrictMode>
    {/* Menampilkan komponen App sebagai isi halaman. */}
    <App />
  </StrictMode>,
)

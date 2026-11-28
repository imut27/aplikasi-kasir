
// Membuat komponen Navbar sebagai menu navigasi.
export default function Navbar() {
  // Mengembalikan tampilan menu navigasi.
  return (
    // Menentukan tata letak dan warna navbar.
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#1e293b', color: '#fff' }}>
      {/* Menampilkan nama perusahaan. */}
      <h2>TechNova</h2>
      {/* Membuat daftar tautan menu secara horizontal. */}
      <ul style={{ display: 'flex', listStyle: 'none', gap: '1rem' }}>
        {/* Menu untuk kembali ke halaman beranda. */}
        <li>Beranda</li>
        {/* Menu untuk melihat daftar layanan. */}
        <li>Layanan</li>
        {/* Menu untuk menuju bagian kontak. */}
        <li>Kontak</li>
      </ul>
    </nav>
  );
}

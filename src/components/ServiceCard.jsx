
// Membuat kartu layanan dengan menerima judul, deskripsi, dan ikon.
export default function ServiceCard({ title, description, icon }) {
  // Mengembalikan tampilan satu kartu layanan.
  return (
    // Membuat bingkai kartu dengan ukuran dan warna tertentu.
    <div style={{ border: '1px solid #cbd5e1', padding: '1.5rem', borderRadius: '8px', width: '250px' }}>
      {/* Menampilkan ikon layanan berukuran besar. */}
      <div style={{ fontSize: '2rem' }}>{icon}</div>
      {/* Menampilkan judul layanan. */}
      <h3>{title}</h3>
      {/* Menampilkan deskripsi layanan. */}
      <p>{description}</p>
    </div>
  );
}

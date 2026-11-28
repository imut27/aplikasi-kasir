// Mengimpor komponen kartu untuk setiap layanan.
import ServiceCard from './ServiceCard';

// Membuat komponen bagian daftar layanan.
export default function ServicesSection() {
  // Menyimpan data layanan yang akan ditampilkan.
  const dataLayanan = [
    // Data layanan pengembangan web.
    { id: 1, title: 'Web Development', description: 'Pengembangan web responsif dan cepat.', icon: '💻' },
    // Data layanan aplikasi mobile.
    { id: 2, title: 'Mobile Apps', description: 'Aplikasi Android dan iOS berkualitas.', icon: '📱' },
    // Data layanan desain UI/UX.
    { id: 3, title: 'UI/UX Design', description: 'Desain antarmuka modern dan intuitif.', icon: '🎨' },
  ];

  // Mengembalikan tampilan daftar layanan.
  return (
    // Membuat bagian layanan dengan jarak dan teks tengah.
    <section style={{ padding: '2rem', textAlign: 'center' }}>
      {/* Menampilkan judul bagian layanan. */}
      <h2>Layanan Kami</h2>
      {/* Membuat wadah kartu layanan secara horizontal. */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
        {/* Mengulang data layanan menjadi beberapa kartu. */}
        {dataLayanan.map((item) => (
          // Mengirim data setiap layanan ke komponen ServiceCard.
          <ServiceCard
            key={item.id}
            title={item.title}
            description={item.description}
            icon={item.icon}
          />
        ))}
      </div>
    </section>
  );
}
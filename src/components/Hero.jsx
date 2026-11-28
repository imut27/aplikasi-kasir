
// Membuat komponen Hero sebagai bagian utama atas halaman.
export default function Hero() {
  // Mengembalikan tampilan bagian hero.
  return (
    // Membuat area hero dengan teks di tengah.
    <section style={{ textAlign: 'center', padding: '4rem 1rem', background: '#f1f5f9' }}>
      {/* Menampilkan judul utama. */}
      <h1>Solusi Digital Terdepan untuk Bisnis Anda</h1>
      {/* Menampilkan deskripsi singkat layanan. */}
      <p>Kami membantu transformasi digital perusahaan Anda dengan teknologi modern.</p>
      {/* Membuat tombol ajakan untuk mempelajari lebih lanjut. */}
      <button style={{ padding: '0.5rem 1rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px' }}>
        Pelajari Lebih Lanjut
      </button>
    </section>
  );
}

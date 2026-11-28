// Mengimpor fitur useState untuk menyimpan data formulir.
import { useState } from 'react';

// Membuat komponen formulir kontak.
export default function ContactForm() {
  // Menyimpan isi seluruh input formulir.
  const [formData, setFormData] = useState({ nama: '', email: '', pesan: '' });
  // Menyimpan status apakah formulir sudah dikirim.
  const [submitted, setSubmitted] = useState(false);

  // Menangani perubahan pada setiap input formulir.
  const handleChange = (e) => {
    // Mengambil nama dan nilai dari input yang diubah.
    const { name, value } = e.target;
    // Memperbarui data formulir sambil menjaga data lama.
    setFormData({ ...formData, [name]: value });
  };

  // Menangani proses pengiriman formulir.
  const handleSubmit = (e) => {
    // Mencegah halaman dimuat ulang saat formulir dikirim.
    e.preventDefault();
    // Memeriksa apakah semua kolom sudah diisi.
    if (formData.nama && formData.email && formData.pesan) {
      // Mengubah status menjadi berhasil dikirim.
      setSubmitted(true);
    } else {
      // Menampilkan peringatan jika ada kolom kosong.
      alert('Mohon isi semua kolom!');
    }
  };

  // Mengembalikan tampilan formulir atau pesan berhasil.
  return (
    // Membuat wadah formulir dengan ukuran dan bingkai.
    <section style={{ maxWidth: '400px', margin: '2rem auto', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      {/* Menampilkan judul formulir. */}
      <h2>Hubungi Kami</h2>
      {/* Menentukan tampilan berdasarkan status pengiriman. */}
      {submitted ? (
        // Menampilkan pesan berhasil setelah formulir dikirim.
        <div style={{ color: 'green', padding: '1rem' }}>
          {/* Menampilkan nama pengirim sebagai ucapan terima kasih. */}
          <h3>Terima kasih, {formData.nama}!</h3>
          {/* Menampilkan email yang digunakan untuk tanggapan. */}
          <p>Pesan Anda telah kami terima. Kami akan menghubungi ke {formData.email}.</p>
        </div>
      ) : (
        // Menampilkan formulir jika pesan belum dikirim.
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Membuat input untuk nama lengkap. */}
          <input type="text" name="nama" placeholder="Nama Lengkap" value={formData.nama} onChange={handleChange} />
          {/* Membuat input untuk email. */}
          <input type="email" name="email" placeholder="Email Perusahaan" value={formData.email} onChange={handleChange} />
          {/* Membuat area teks untuk pesan konsultasi. */}
          <textarea name="pesan" placeholder="Pesan Konsultasi" value={formData.pesan} onChange={handleChange} />
          {/* Membuat tombol untuk mengirim formulir. */}
          <button type="submit" style={{ background: '#2563eb', color: '#fff', padding: '0.5rem', border: 'none' }}>
            Kirim Pesan
          </button>
        </form>
      )}
    </section>
  );
}

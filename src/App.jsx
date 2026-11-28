// Mengimpor komponen menu navigasi.
import Navbar from "./components/Navbar";
// Mengimpor komponen bagian utama halaman.
import Hero from "./components/Hero";
// Mengimpor komponen daftar layanan.
import ServicesSection from "./components/ServicesSection";
// Mengimpor komponen formulir kontak.
import ContactForm from "./components/ContactForm";
// Mengimpor komponen bagian bawah halaman.
import Footer from "./components/Footer";
// Mengimpor komponen daftar tim.
import Team from "./components/Team";

// Mengimpor file CSS khusus komponen aplikasi.
import "./App.css";

// Membuat komponen utama aplikasi.
function App() {
  // Mengembalikan susunan semua bagian halaman.
  return (
    // Membungkus seluruh konten dalam satu elemen div.
    <div className="app-wrapper">
      {/* Menampilkan bagian navigasi. */}
      <Navbar />
      {/* Menampilkan bagian utama atau hero. */}
      <Hero />
      {/* Menampilkan daftar layanan. */}
      <ServicesSection />
      {/* Menampilkan daftar anggota tim. */}
      <Team />
      {/* Menampilkan formulir kontak. */}
      <ContactForm />
      {/* Menampilkan bagian footer. */}
      <Footer />
    </div>
  );
}

// Mengekspor komponen App agar dapat digunakan di main.jsx.
export default App;
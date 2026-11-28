// Mengimpor komponen animasi dari Framer Motion.
import { motion } from "framer-motion";
// Mengimpor gambar untuk anggota tim pertama.
import imgpsvg from "../assets/gambar-p.svg";
// Mengimpor gambar untuk anggota tim lainnya.
import imgp from "../assets/p.svg";

// Menyimpan data seluruh anggota tim.
const teamMembers = [
  // Data anggota tim Naura.
  { name: "Naura", role: "CEO", img: imgpsvg },
  // Data anggota tim Lili.
  { name: "Lili", role: "CTO", img: imgp },
  // Data anggota tim Naila.
  { name: "Naila", role: "CMO", img: imgp },
];

// Membuat komponen bagian tim.
export default function Team() {
  // Mengembalikan tampilan daftar anggota tim.
  return (
    // Membuat bagian tim dengan identitas dan kelas CSS.
    <section id="team" className="section section-light">
      {/* Menampilkan judul bagian tim. */}
      <h3 className="section-heading">Tim Kami</h3>
      {/* Membuat wadah grid berisi kartu tim. */}
      <div className="grid-3">
        {/* Mengulang data tim menjadi kartu animasi. */}
        {teamMembers.map((member, i) => (
          // Mengatur animasi dan data kartu anggota tim.
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.8 }}
            className="section-card team-card">
            {/* Menampilkan foto anggota tim. */}
            <img src={member.img} alt={member.name} loading="lazy" />
            {/* Menampilkan nama anggota tim. */}
            <h4>{member.name}</h4>
            {/* Menampilkan jabatan anggota tim. */}
            <p>{member.role}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
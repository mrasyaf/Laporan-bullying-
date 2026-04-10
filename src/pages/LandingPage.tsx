import { Link } from 'react-router-dom';
import { ShieldAlert, ShieldCheck, Users, MessageSquare, ArrowRight, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-[Plus_Jakarta_Sans]">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-bottom border-gray-100 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <ShieldAlert className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">SIPEBUS</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login">
            <Button variant="ghost" className="text-gray-600 font-medium">Masuk</Button>
          </Link>
          <Link to="/login">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 rounded-full">Lapor Sekarang</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 pt-20 pb-32 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-blue-600 uppercase bg-blue-50 rounded-full">
            Lingkungan Sekolah Aman & Nyaman
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
            Hentikan Bullying, <br />
            <span className="text-blue-600">Suarakan Keberanianmu.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Platform pelaporan bullying rahasia dan aman. Bantu kami menciptakan sekolah yang bebas dari kekerasan dan intimidasi.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/login">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-full font-bold shadow-lg shadow-blue-200 flex items-center gap-2">
                Buat Laporan <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-8 py-6 text-lg rounded-full font-bold border-2">
              Pelajari Lebih Lanjut
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Mengapa Menggunakan SIPEBUS?</h2>
            <p className="text-gray-600 max-w-xl mx-auto">Kami mengutamakan keamanan dan kerahasiaan setiap laporan yang masuk.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
                title: "Aman & Rahasia",
                description: "Identitas pelapor dilindungi sepenuhnya. Kamu bisa memilih untuk tetap anonim saat melapor."
              },
              {
                icon: <MessageSquare className="w-8 h-8 text-blue-600" />,
                title: "Penanganan Cepat",
                description: "Laporan langsung diterima oleh Guru BK dan Admin untuk segera ditindaklanjuti."
              },
              {
                icon: <Users className="w-8 h-8 text-blue-600" />,
                title: "Lingkungan Positif",
                description: "Bersama-sama kita membangun budaya sekolah yang saling menghargai dan mendukung."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
              >
                <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-md">
              <ShieldAlert className="text-white w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-gray-900">SIPEBUS</span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2026 SIPEBUS - Sistem Pelaporan Bullying Sekolah. Semua hak dilindungi.
          </p>
          <div className="flex gap-6 text-sm text-gray-600 font-medium">
            <a href="#" className="hover:text-blue-600">Kebijakan Privasi</a>
            <a href="#" className="hover:text-blue-600">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-blue-600">Kontak</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

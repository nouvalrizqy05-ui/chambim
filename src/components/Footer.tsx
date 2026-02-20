import { GraduationCap, Phone, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                  <GraduationCap className="text-blue-900" size={28} />
                </div>
                <span className="text-2xl font-bold">Champions</span>
              </div>
              <p className="text-blue-100 mb-4">
                Bimbingan belajar privat terpercaya di Semarang dengan sistem guru datang ke rumah.
              </p>
              <div className="inline-block bg-yellow-400 text-blue-900 px-4 py-2 rounded-lg font-bold text-sm">
                Termurah di Kota Semarang
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Kontak</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Phone className="flex-shrink-0 text-yellow-400" size={20} />
                  <div>
                    <p className="font-medium">0896 4851 4593 (Fatkhan)</p>
                    <p className="font-medium">0858 0019 0044 (Rina)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="flex-shrink-0 text-yellow-400" size={20} />
                  <p>Semarang, Jawa Tengah</p>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="flex-shrink-0 text-yellow-400" size={20} />
                  <p>Hubungi via WhatsApp</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Layanan Kami</h3>
              <ul className="space-y-2 text-blue-100">
                <li>• Les Privat TK - SMA</li>
                <li>• Calistung</li>
                <li>• Matematika, Fisika, Kimia</li>
                <li>• Bahasa Inggris</li>
                <li>• Baca Tulis Al-Quran</li>
                <li>• Dan mata pelajaran lainnya</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center">
            <p className="text-blue-100">
              © {currentYear} Champions Bimbingan Belajar. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

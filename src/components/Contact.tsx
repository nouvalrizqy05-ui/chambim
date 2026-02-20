import { Phone, MessageCircle, MapPin, Mail } from 'lucide-react';

export default function Contact() {
  const registrationFormat = [
    'Nama Siswa',
    'Alamat Lengkap',
    'L/P (Jenis Kelamin)',
    'Sekolah',
    'Kelas',
    'Mapel yang dibutuhkan'
  ];

  const whatsappMessage = `Halo Champions, saya ingin mendaftar les privat.%0A%0ANama Siswa: %0AAlamat Lengkap: %0AJenis Kelamin: %0ASekolah: %0AKelas: %0AMapel yang dibutuhkan: `;

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              Cara Daftar
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Daftar sekarang dan mulai tingkatkan prestasi akademik Anda bersama kami!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <MessageCircle className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Hubungi Via WhatsApp</h3>
              </div>

              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <p className="text-sm font-medium text-gray-600 mb-3">Format Pendaftaran:</p>
                  <div className="space-y-2">
                    {registrationFormat.map((item, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                          {index + 1}
                        </div>
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <a
                    href={`https://wa.me/6289648514593?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-green-500 text-white p-5 rounded-xl hover:bg-green-600 transition-all shadow-lg hover:shadow-xl group"
                  >
                    <div className="flex items-center gap-4">
                      <Phone size={24} />
                      <div className="text-left">
                        <div className="font-bold text-lg">0896 4851 4593</div>
                        <div className="text-sm opacity-90">Fatkhan</div>
                      </div>
                    </div>
                    <div className="transform group-hover:translate-x-1 transition-transform">→</div>
                  </a>

                  <a
                    href={`https://wa.me/6285800190044?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-green-500 text-white p-5 rounded-xl hover:bg-green-600 transition-all shadow-lg hover:shadow-xl group"
                  >
                    <div className="flex items-center gap-4">
                      <Phone size={24} />
                      <div className="text-left">
                        <div className="font-bold text-lg">0858 0019 0044</div>
                        <div className="text-sm opacity-90">Rina</div>
                      </div>
                    </div>
                    <div className="transform group-hover:translate-x-1 transition-transform">→</div>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Mail className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Informasi Kontak</h3>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl">
                  <MapPin className="text-blue-600 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Lokasi</h4>
                    <p className="text-gray-700">Semarang, Jawa Tengah</p>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-xl">
                  <h4 className="font-bold text-lg mb-3">Jam Operasional</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Senin - Jumat</span>
                      <span className="font-bold">08:00 - 20:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sabtu - Minggu</span>
                      <span className="font-bold">08:00 - 18:00</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-yellow-50 border-2 border-yellow-400 rounded-xl">
                  <h4 className="font-bold text-yellow-900 mb-2 text-lg">Respon Cepat!</h4>
                  <p className="text-yellow-800 text-sm">
                    Kami siap melayani pertanyaan dan pendaftaran Anda dengan respon yang cepat melalui WhatsApp
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-2xl p-8 md:p-12 text-white text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Siap Meningkatkan Prestasi Akademik?
            </h3>
            <p className="text-xl mb-8 text-blue-100">
              Daftar sekarang dan dapatkan pengalaman belajar yang menyenangkan!
            </p>
            <a
              href={`https://wa.me/6289648514593?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-yellow-400 text-blue-900 px-10 py-5 rounded-xl font-bold text-lg hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-xl"
            >
              <MessageCircle size={24} />
              Daftar via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

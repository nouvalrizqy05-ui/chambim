import { Home, Award, Users, Clock } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              Tentang Champions
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Bimbingan belajar privat terpercaya di Semarang dengan sistem guru datang ke rumah.
              Kami hadir untuk membantu meningkatkan prestasi akademik siswa dari berbagai jenjang pendidikan.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center p-6 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
                <Home className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Guru ke Rumah</h3>
              <p className="text-gray-700">
                Belajar lebih nyaman di rumah dengan pengajar profesional
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Guru Berpengalaman</h3>
              <p className="text-gray-700">
                Tenaga pengajar profesional dan berpengalaman
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Privat 1-on-1</h3>
              <p className="text-gray-700">
                Pembelajaran personal sesuai kebutuhan siswa
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
                <Clock className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Jadwal Fleksibel</h3>
              <p className="text-gray-700">
                Atur jadwal belajar sesuai kenyamanan Anda
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Untuk Semua Jenjang Pendidikan</h3>
            <p className="text-xl mb-6">TK, SD, SMP, dan SMA</p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium">Calistung</span>
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium">Matematika</span>
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium">Fisika</span>
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium">Kimia</span>
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium">Bahasa Inggris</span>
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-medium">Dan Lainnya</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

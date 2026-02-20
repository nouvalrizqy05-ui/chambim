import { GraduationCap, BookOpen, Users, CalendarCheck, Wallet } from 'lucide-react';

const advantages = [
  {
    icon: GraduationCap,
    title: 'Guru Berpengalaman dan Profesional',
    description: 'Tenaga pengajar kami adalah profesional yang telah terbukti berpengalaman dalam membimbing siswa mencapai prestasi terbaik'
  },
  {
    icon: BookOpen,
    title: 'Materi Sesuai Kurikulum',
    description: 'Semua materi pembelajaran disesuaikan dengan kurikulum terbaru dan kebutuhan akademik siswa'
  },
  {
    icon: Users,
    title: 'Metode Pengajaran Interaktif',
    description: 'Pembelajaran yang menyenangkan dan interaktif untuk meningkatkan pemahaman siswa secara maksimal'
  },
  {
    icon: CalendarCheck,
    title: 'Jadwal Fleksibel',
    description: 'Atur jadwal belajar sesuai dengan kenyamanan dan kesibukan Anda tanpa khawatir bentrok dengan aktivitas lain'
  },
  {
    icon: Wallet,
    title: 'Biaya Les yang Sangat Terjangkau',
    description: 'Investasi pendidikan berkualitas dengan harga yang bersahabat untuk semua kalangan'
  }
];

export default function Advantages() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE2YzAtNi42MjctNS4zNzMtMTItMTItMTJzLTEyIDUuMzczLTEyIDEyIDUuMzczIDEyIDEyIDEyIDEyLTUuMzczIDEyLTEyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Keunggulan Kami
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Mengapa memilih Champions sebagai partner belajar Anda?
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => {
              const Icon = advantage.icon;
              return (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-8 hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-white/40 hover:-translate-y-2"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-400 rounded-full mb-6">
                    <Icon className="text-blue-900" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{advantage.title}</h3>
                  <p className="text-blue-100 leading-relaxed">{advantage.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block bg-yellow-400 text-blue-900 px-8 py-4 rounded-xl font-bold text-xl shadow-xl">
              TERMURAH DI KOTA SEMARANG
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

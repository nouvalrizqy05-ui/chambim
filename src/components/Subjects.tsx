import { Calculator, Atom, Beaker, BookOpen, Globe, BookA } from 'lucide-react';

const subjects = [
  {
    icon: BookA,
    name: 'Calistung',
    description: 'Membaca, Menulis, dan Berhitung untuk usia dini',
    levels: ['TK', 'SD'],
    color: 'bg-pink-500'
  },
  {
    icon: Calculator,
    name: 'Matematika',
    description: 'Konsep matematika dari dasar hingga lanjut',
    levels: ['SD', 'SMP', 'SMA'],
    color: 'bg-blue-500'
  },
  {
    icon: Atom,
    name: 'Fisika',
    description: 'Memahami fenomena alam dan hukum fisika',
    levels: ['SMP', 'SMA'],
    color: 'bg-green-500'
  },
  {
    icon: Beaker,
    name: 'Kimia',
    description: 'Belajar reaksi kimia dan konsep molekul',
    levels: ['SMP', 'SMA'],
    color: 'bg-yellow-500'
  },
  {
    icon: Globe,
    name: 'Bahasa Inggris',
    description: 'Tingkatkan kemampuan berbahasa Inggris',
    levels: ['SD', 'SMP', 'SMA'],
    color: 'bg-red-500'
  },
  {
    icon: BookOpen,
    name: 'Baca Tulis Al-Quran',
    description: 'Pembelajaran membaca dan menulis Al-Quran',
    levels: ['TK', 'SD', 'SMP'],
    color: 'bg-teal-500'
  }
];

export default function Subjects() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              Mata Pelajaran
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Kami menyediakan berbagai mata pelajaran untuk semua jenjang pendidikan dengan metode pembelajaran yang interaktif dan menyenangkan
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subjects.map((subject, index) => {
              const Icon = subject.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2"
                >
                  <div className={`${subject.color} p-6 flex items-center justify-center h-32`}>
                    <Icon className="text-white" size={64} strokeWidth={1.5} />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{subject.name}</h3>
                    <p className="text-gray-600 mb-4">{subject.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {subject.levels.map((level, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {level}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

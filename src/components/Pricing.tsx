import { Check, Clock, CreditCard } from 'lucide-react';

const pricingData = [
  { grade: 'TK', price: '30.000', duration: '90 menit', color: 'from-pink-500 to-pink-600' },
  { grade: '1-5 SD', price: '31.000', duration: '90 menit', color: 'from-blue-500 to-blue-600' },
  { grade: '6 SD', price: '33.000', duration: '90 menit', color: 'from-green-500 to-green-600' },
  { grade: '7 SMP', price: '35.000', duration: '90 menit', color: 'from-teal-500 to-teal-600' },
  { grade: '8 SMP', price: '35.000', duration: '90 menit', color: 'from-cyan-500 to-cyan-600' },
  { grade: '9 SMP', price: '40.000', duration: '90 menit', color: 'from-blue-600 to-blue-700' },
  { grade: '10 SMA', price: '45.000', duration: '90 menit', color: 'from-orange-500 to-orange-600' },
  { grade: '11 SMA', price: '45.000', duration: '90 menit', color: 'from-red-500 to-red-600' },
  { grade: '12 SMA', price: '47.000', duration: '90 menit', color: 'from-rose-500 to-rose-600' }
];

const specialProgram = {
  name: 'Baca Tulis Al-Quran',
  levels: 'Usia TK - SMP',
  price: '30.000',
  duration: '90 menit'
};

export default function Pricing() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
              Biaya Les Privat
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-4">
              Harga terjangkau untuk semua jenjang pendidikan
            </p>
            <div className="inline-flex items-center gap-2 bg-yellow-100 border-2 border-yellow-400 px-6 py-3 rounded-lg">
              <Clock size={20} className="text-yellow-700" />
              <span className="text-yellow-900 font-bold">Biaya Setiap Pertemuan (90 Menit)</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {pricingData.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2 border-2 border-gray-100"
              >
                <div className={`bg-gradient-to-r ${item.color} p-6 text-white`}>
                  <h3 className="text-2xl font-bold mb-2">{item.grade}</h3>
                  <div className="flex items-baseline">
                    <span className="text-sm">Rp.</span>
                    <span className="text-4xl font-bold mx-1">{item.price}</span>
                    <span className="text-sm">/ pertemuan</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-gray-700 mb-4">
                    <Clock size={18} className="text-blue-600" />
                    <span className="font-medium">{item.duration}</span>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Check size={16} className="text-green-500" />
                      <span>Guru berpengalaman</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check size={16} className="text-green-500" />
                      <span>Materi sesuai kurikulum</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check size={16} className="text-green-500" />
                      <span>Jadwal fleksibel</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl shadow-2xl p-8 md:p-12 text-white mb-12">
            <div className="text-center mb-6">
              <h3 className="text-3xl font-bold mb-2">Program Khusus</h3>
              <p className="text-xl">{specialProgram.name}</p>
              <p className="text-lg opacity-90">{specialProgram.levels}</p>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold">Rp. {specialProgram.price}</div>
                <div className="text-lg opacity-90">per pertemuan</div>
              </div>
              <div className="hidden md:block w-px h-16 bg-white/30"></div>
              <div className="text-center">
                <div className="text-3xl font-bold">{specialProgram.duration}</div>
                <div className="text-lg opacity-90">durasi</div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <CreditCard className="text-blue-600" size={32} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-blue-900 mb-2">Sistem Pembayaran</h4>
                <p className="text-gray-700">
                  Pembayaran dilakukan <span className="font-bold">1 bulan sekali</span> pada tanggal <span className="font-bold">1 sampai 3</span> bulan berikutnya
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

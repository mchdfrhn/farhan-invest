import React from 'react';
import { TrendingUp, PieChart, BarChart3, CheckCircle } from 'lucide-react';

export default function InvestmentInstruments() {
  const investmentTypes = [
    {
      name: "Reksadana",
      icon: <PieChart className="w-12 h-12" />,
      risk: "Rendah - Menengah",
      description: "Investasi kolektif yang dikelola manajer investasi profesional",
      benefits: ["Modal kecil mulai Rp 100rb", "Diversifikasi otomatis", "Likuiditas tinggi"]
    },
    {
      name: "Emas",
      icon: <TrendingUp className="w-12 h-12" />,
      risk: "Rendah",
      description: "Aset safe haven yang melindungi dari inflasi",
      benefits: ["Nilai stabil jangka panjang", "Lindung nilai inflasi", "Mudah dicairkan"]
    },
    {
      name: "Saham Pemula",
      icon: <BarChart3 className="w-12 h-12" />,
      risk: "Menengah - Tinggi",
      description: "Investasi kepemilikan perusahaan dengan potensi return tinggi",
      benefits: ["Potensi keuntungan tinggi", "Dividen rutin", "Kepemilikan perusahaan"]
    }
  ];

  return (
    <section id="instruments" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Instrumen Investasi Kami</h2>
          <p className="text-xl text-gray-600">Pilihan investasi yang disesuaikan dengan profil risiko Anda</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {investmentTypes.map((investment, index) => (
            <div key={index} className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition border border-gray-100">
              <div className="text-blue-600 mb-4 bg-blue-100 p-3 rounded-full w-fit">{investment.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{investment.name}</h3>
              <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                Risiko: {investment.risk}
              </div>
              <p className="text-gray-600 mb-6">{investment.description}</p>
              <div className="space-y-2">
                {investment.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
"use client"; // Diperlukan karena menggunakan useState

import React, { useState } from 'react';
import { CheckCircle, DollarSign, PieChart, BarChart3 } from 'lucide-react';

export default function Services() {
  const [activeService, setActiveService] = useState<number | null>(null);

  const services = [
    // ... data services (sama seperti sebelumnya)
    {
      id: 1,
      tier: "Basic Budgeting",
      price: "Rp 250.000",
      duration: "Konsultasi 1x (60 menit)",
      icon: <DollarSign className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500",
      features: [
        "Analisis profil risiko investasi",
        "Rekomendasi reksadana untuk pemula",
        "Strategi diversifikasi dasar",
        "E-book panduan investasi"
      ],
      suitable: "Cocok untuk pemula yang baru mulai berinvestasi"
    },
    {
      id: 2,
      tier: "Investment Starter",
      price: "Rp 750.000",
      duration: "Konsultasi 3x (masing-masing 60 menit)",
      icon: <PieChart className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500",
      popular: true,
      features: [
        "Semua fitur Basic Budgeting",
        "Perencanaan investasi emas & saham pemula",
        "Monitoring portofolio bulanan",
        "Akses grup eksklusif investor",
        "Rebalancing portofolio 1x"
      ],
      suitable: "Cocok untuk yang ingin membangun portofolio diversifikasi"
    },
    {
      id: 3,
      tier: "Advanced Investment Planning",
      price: "Rp 1.750.000",
      duration: "Konsultasi 6x + Follow-up 3 bulan",
      icon: <BarChart3 className="w-8 h-8" />,
      color: "from-orange-500 to-red-500",
      features: [
        "Semua fitur Investment Starter",
        "Strategi investasi saham growth & value",
        "Analisis fundamental perusahaan",
        "Tax planning untuk investasi",
        "Rebalancing portofolio unlimited",
        "Prioritas konsultasi via WhatsApp"
      ],
      suitable: "Cocok untuk investor serius yang ingin maksimalkan return"
    }
  ];

  return (
    <section id="services" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Paket Layanan Konsultasi</h2>
          <p className="text-xl text-gray-600">Pilih paket yang sesuai dengan kebutuhan investasi Anda</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className={`relative bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition ${service.popular ? 'ring-4 ring-purple-500' : ''}`}
            >
              {service.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 text-sm font-bold rounded-bl-lg">
                  TERPOPULER
                </div>
              )}
              
              <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
                <div className="mb-4 bg-white/30 p-2 rounded-full w-fit">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{service.tier}</h3>
                <div className="text-4xl font-bold mb-1">{service.price}</div>
                <div className="text-sm opacity-90">{service.duration}</div>
              </div>

              <div className="p-6">
                <div className="mb-6">
                  <div className="text-sm font-semibold text-gray-500 mb-3 uppercase border-b pb-2">FITUR LAYANAN:</div>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl mb-6 border border-blue-200">
                  <div className="text-xs font-semibold text-blue-800 mb-1">COCOK UNTUK:</div>
                  <div className="text-sm text-gray-700 font-medium">{service.suitable}</div>
                </div>

                <button 
                  onClick={() => setActiveService(service.id)}
                  className={`w-full bg-gradient-to-r ${service.color} text-white py-3 rounded-xl font-semibold hover:shadow-lg transition transform hover:brightness-110`}
                >
                  Pilih Paket Ini
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
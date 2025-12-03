import React from 'react';
import { Target } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Mulai Investasi dengan
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Percaya Diri</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Konsultasi investasi personal untuk membantu Anda memilih instrumen yang sesuai dengan profil risiko dan tujuan keuangan Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#services" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transition transform hover:-translate-y-1">
              Lihat Layanan
            </a>
            <a href="#contact" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold border-2 border-blue-600 hover:bg-blue-50 transition">
              Konsultasi Gratis
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition border-b-4 border-blue-500">
            <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-gray-600">Klien Terlayani</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition border-b-4 border-purple-500">
            <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
            <div className="text-gray-600">Tingkat Kepuasan</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center transform hover:scale-105 transition border-b-4 border-pink-500">
            <div className="text-4xl font-bold text-pink-600 mb-2">Rp 50M+</div>
            <div className="text-gray-600">Aset Terkelola</div>
          </div>
        </div>
      </div>
    </section>
  );
}
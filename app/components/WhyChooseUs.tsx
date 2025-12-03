import React from 'react';
import { TrendingUp, Shield, Target } from 'lucide-react';

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-blue-700 to-purple-800 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Mengapa Pilih InvestSmart?</h2>
          <p className="text-xl opacity-90">Komitmen kami untuk kesuksesan investasi Anda</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white/10 rounded-xl">
            <div className="bg-white/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Terpercaya & Berpengalaman</h3>
            <p className="opacity-90">Tim konsultan bersertifikat dengan pengalaman 10+ tahun di industri keuangan</p>
          </div>
          <div className="text-center p-6 bg-white/10 rounded-xl">
            <div className="bg-white/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Pendekatan Personal</h3>
            <p className="opacity-90">Strategi investasi disesuaikan dengan profil risiko dan tujuan keuangan Anda</p>
          </div>
          <div className="text-center p-6 bg-white/10 rounded-xl">
            <div className="bg-white/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Hasil Terukur</h3>
            <p className="opacity-90">Monitoring dan evaluasi berkala untuk memastikan portofolio tetap optimal</p>
          </div>
        </div>
      </div>
    </section>
  );
}
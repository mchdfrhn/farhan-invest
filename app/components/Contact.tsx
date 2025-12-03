"use client"; // Diperlukan karena menggunakan useState

import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  const [contactMessage, setContactMessage] = useState<string>('');

  // Handler untuk form kontak
  const handleContactSubmit = () => {
    // Di sini Anda akan menambahkan logika pengiriman data ke backend (misalnya Firestore atau API)
    setContactMessage('Pesan terkirim! Tim kami akan segera menghubungi Anda.');
    // Hapus pesan setelah 3 detik
    setTimeout(() => setContactMessage(''), 3000);
  };

  return (
    <section id="contact" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Hubungi Kami</h2>
          <p className="text-xl text-gray-600">Siap memulai perjalanan investasi Anda? Hubungi kami sekarang!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl shadow-inner">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Informasi Kontak</h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-600 p-3 rounded-xl shadow-md">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Telepon</div>
                  <a href="tel:+6281234567890" className="text-gray-600 hover:text-blue-600 transition">+62 889-7108-7208</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-purple-600 p-3 rounded-xl shadow-md">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Email</div>
                  <a href="mailto:konsultasi@investsmart.id" className="text-gray-600 hover:text-purple-600 transition">mochamadfarhanali@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-pink-600 p-3 rounded-xl shadow-md">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Alamat</div>
                  <div className="text-gray-600">Jl. Laksamana Malahayati No.6, RT.6/RW.12, Pd. Bambu, Kec. Duren Sawit, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13430</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Jadwalkan Konsultasi</h3>
            <div className="space-y-4">
              <input 
                type="text" 
                placeholder="Nama Lengkap" 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <input 
                type="tel" 
                placeholder="Nomor WhatsApp" 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <select 
                defaultValue="Pilih Paket Layanan"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 appearance-none bg-white"
              >
                <option disabled>Pilih Paket Layanan</option>
                <option>Basic Budgeting</option>
                <option>Investment Starter (Terpopuler)</option>
                <option>Advanced Investment Planning</option>
              </select>
              <textarea 
                placeholder="Pesan / Pertanyaan (Opsional)" 
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              ></textarea>
              
              {contactMessage && (
                <p className="text-center text-sm font-bold text-green-700 bg-green-100 p-3 rounded-xl border border-green-200">
                  {contactMessage}
                </p>
              )}

              <button 
                onClick={handleContactSubmit}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-xl transition transform hover:-translate-y-0.5"
              >
                Kirim Pesan
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
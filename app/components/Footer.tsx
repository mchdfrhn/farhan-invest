import React from 'react';
import { Target } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Target className="w-6 h-6 text-blue-400" />
              <span className="text-xl font-bold">FarhanInvest</span>
            </div>
            <p className="text-gray-400 text-sm">Konsultan investasi terpercaya untuk masa depan finansial Anda.</p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-blue-300">Layanan</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#services" className="hover:text-white transition">Basic Budgeting</a></li>
              <li><a href="#services" className="hover:text-white transition">Investment Starter</a></li>
              <li><a href="#services" className="hover:text-white transition">Advanced Planning</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-purple-300">Instrumen</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#instruments" className="hover:text-white transition">Reksadana</a></li>
              <li><a href="#instruments" className="hover:text-white transition">Emas</a></li>
              <li><a href="#instruments" className="hover:text-white transition">Saham Pemula</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-pink-300">Perusahaan</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">Tentang Kami</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">Karir</a></li>
              <li><a href="#contact" className="hover:text-white transition">Kontak</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; 2025 FarhanInvest. All rights reserved. | <a href="#" className="hover:text-white transition">Privacy Policy</a> | <a href="#" className="hover:text-white transition">Terms of Service</a></p>
        </div>
      </div>
    </footer>
  );
}
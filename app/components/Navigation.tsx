"use client"; // Diperlukan karena menggunakan useState

import React, { useState } from 'react';
import { Target, Menu, X } from 'lucide-react';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Target className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-800">FarhanInvest</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition">Beranda</a>
            <a href="#services" className="text-gray-700 hover:text-blue-600 transition">Layanan</a>
            <a href="#instruments" className="text-gray-700 hover:text-blue-600 transition">Instrumen</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition">Kontak</a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-gray-700 hover:text-blue-600">Beranda</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-gray-700 hover:text-blue-600">Layanan</a>
            <a href="#instruments" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-gray-700 hover:text-blue-600">Instrumen</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-gray-700 hover:text-blue-600">Kontak</a>
          </div>
        )}
      </div>
    </nav>
  );
}
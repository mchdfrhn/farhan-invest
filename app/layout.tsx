import './globals.css';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

// Metadata untuk SEO (fitur App Router)
export const metadata = {
  title: 'FarhanInvest - Konsultan Investasi Personal',
  description: 'Mulai investasi dengan percaya diri. Layanan konsultasi yang disesuaikan dengan profil risiko dan tujuan keuangan Anda.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
          <Navigation />
          {children} {/* Konten dari app/page.tsx akan dimuat di sini */}
          <Footer />
        </div>
      </body>
    </html>
  );
}
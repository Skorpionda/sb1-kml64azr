import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Etusivu', href: '#etusivu' },
    { name: 'Palvelut', href: '#palvelut' },
    { name: 'Performance Lab', href: '#performance-lab' },
    { name: 'Kamppailu', href: '#kamppailu' },
    { name: 'Tapahtumat', href: '#tapahtumat' },
    { name: 'Blogi & Vinkit', href: '#blogi' },
    { name: 'Kauppa', href: '#kauppa' },
    { name: 'Asiakaspalautteet', href: '#asiakaspalautteet' },
    { name: 'Yhteys', href: '#yhteys' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/95 backdrop-blur-sm border-b border-neutral-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Päänavigaatio">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <a href="#etusivu" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">MT</span>
              </div>
              <div>
                <h1 className="text-white font-bold text-lg leading-tight">Menestyksen Tekijät</h1>
                <p className="text-neutral-400 text-xs">Me teemme voittajia.</p>
              </div>
            </a>
          </div>

          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-neutral-300 hover:text-white hover:bg-neutral-800 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="hidden lg:block">
            <a
              href="#yhteys"
              className="inline-flex items-center px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
            >
              Varaa aloituskartoitus
            </a>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-neutral-300 hover:text-white p-2"
              aria-label="Avaa valikko"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-neutral-800">
            <div className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-neutral-300 hover:text-white hover:bg-neutral-800 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#yhteys"
                className="inline-flex items-center justify-center px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Varaa aloituskartoitus
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

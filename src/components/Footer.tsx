import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">MT</span>
              </div>
              <div>
                <h2 className="text-white font-bold text-lg leading-tight">Menestyksen Tekijät</h2>
                <p className="text-neutral-400 text-xs">Me teemme voittajia.</p>
              </div>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Menestyksen Tekijät® on kattava valmennus- ja treenipalvelu kilpaurheilijoille ja kunnianhimoisille harrastajille.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Palvelut</h3>
            <ul className="space-y-2">
              <li>
                <a href="#palvelut" className="text-neutral-400 hover:text-white text-sm transition-colors">
                  Kaikki palvelut
                </a>
              </li>
              <li>
                <a href="#performance-lab" className="text-neutral-400 hover:text-white text-sm transition-colors">
                  Performance Lab
                </a>
              </li>
              <li>
                <a href="#kamppailu" className="text-neutral-400 hover:text-white text-sm transition-colors">
                  Kamppailu
                </a>
              </li>
              <li>
                <a href="#tapahtumat" className="text-neutral-400 hover:text-white text-sm transition-colors">
                  Tapahtumat
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Tietoa</h3>
            <ul className="space-y-2">
              <li>
                <a href="#blogi" className="text-neutral-400 hover:text-white text-sm transition-colors">
                  Blogi & Vinkit
                </a>
              </li>
              <li>
                <a href="#asiakaspalautteet" className="text-neutral-400 hover:text-white text-sm transition-colors">
                  Asiakaspalautteet
                </a>
              </li>
              <li>
                <a href="#kauppa" className="text-neutral-400 hover:text-white text-sm transition-colors">
                  Kauppa
                </a>
              </li>
              <li>
                <a href="#yhteys" className="text-neutral-400 hover:text-white text-sm transition-colors">
                  Yhteys & Ajanvaraus
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Yhteystiedot</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-neutral-400 text-sm">
                  Helsinkinkatu 15<br />
                  00100 Helsinki
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-red-600 flex-shrink-0" />
                <a href="tel:+358401234567" className="text-neutral-400 hover:text-white text-sm transition-colors">
                  +358 40 123 4567
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-red-600 flex-shrink-0" />
                <a href="mailto:info@menestyksentekijat.fi" className="text-neutral-400 hover:text-white text-sm transition-colors">
                  info@menestyksentekijat.fi
                </a>
              </li>
            </ul>
            <div className="flex items-center space-x-4 mt-6">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-12 pt-8 text-center">
          <p className="text-neutral-500 text-sm">
            &copy; {currentYear} Menestyksen Tekijät®. Kaikki oikeudet pidätetään.
          </p>
        </div>
      </div>
    </footer>
  );
}

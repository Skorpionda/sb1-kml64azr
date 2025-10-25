import { ArrowRight, Target, TrendingUp, Zap } from 'lucide-react';
import CTAButton from '../components/CTAButton';

export default function Hero() {
  return (
    <section id="etusivu" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="mb-8">
          <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
            <Zap size={16} className="text-red-600" />
            <span className="text-red-600 text-sm font-semibold">Voitto tai kuolema.</span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Menestyksen Tekijät<sup className="text-2xl">®</sup>
          </h1>
          <p className="text-2xl sm:text-3xl text-neutral-300 font-semibold mb-4">
            Me teemme voittajia.
          </p>
          <p className="text-lg sm:text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Kattava valmennus- ja treenipalvelu kilpaurheilijoille ja kunnianhimoisille harrastajille. Mentaalivalmennus, fyysinen treeni, hermostollinen palautuminen ja kilpailullinen tekeminen.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <CTAButton href="#yhteys" variant="primary" size="lg">
            Varaa aloituskartoitus
            <ArrowRight size={20} className="ml-2" />
          </CTAButton>
          <CTAButton href="#tapahtumat" variant="outline" size="lg">
            Ilmoittaudu tapahtumaan
          </CTAButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-xl p-6 hover:border-red-600/50 transition-colors">
            <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Target className="text-red-600" size={24} />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">Mentaalivalmennus</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Vahvista mentaalista kestävyyttäsi ja löydä voittajan mindset ammattivalmentajien ohjauksessa.
            </p>
          </div>

          <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-xl p-6 hover:border-red-600/50 transition-colors">
            <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <TrendingUp className="text-red-600" size={24} />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">Performance Lab</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Kehitä fyysistä suorituskykyäsi ja optimoi hermostollinen palautuminen huipputason laitteilla.
            </p>
          </div>

          <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-xl p-6 hover:border-red-600/50 transition-colors">
            <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <Zap className="text-red-600" size={24} />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">Kamppailu</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Opi tehokkaita kamppailutekniikoita ja testaa rajojasi turvallisessa ja kannustavassa ympäristössä.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <a href="#palvelut" className="flex flex-col items-center text-neutral-400 hover:text-white transition-colors" aria-label="Vieritä alas">
          <span className="text-sm mb-2">Tutustu palveluihin</span>
          <div className="w-6 h-10 border-2 border-neutral-600 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-red-600 rounded-full animate-bounce"></div>
          </div>
        </a>
      </div>
    </section>
  );
}

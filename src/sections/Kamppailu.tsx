import { Shield, Sword, Users, Trophy, Target, Flame, ArrowRight } from 'lucide-react';
import CTAButton from '../components/CTAButton';
import SchemaMarkup from '../components/SchemaMarkup';

export default function Kamppailu() {
  const disciplines = [
    {
      icon: Shield,
      title: 'Sparraus',
      description: 'Kehitä taitojasi aidoissa tilanteissa turvallisessa ja kontrolloidussa ympäristössä.',
    },
    {
      icon: Sword,
      title: 'Iskutekniikat',
      description: 'Opi tehokkaat lyönti- ja potkutekniikat ammattivalmentajien ohjauksessa.',
    },
    {
      icon: Target,
      title: 'Paini & Ottelut',
      description: 'Hallitse heitot, lukkiot ja maakamppailu kokeneiden valmentajien avulla.',
    },
    {
      icon: Flame,
      title: 'Konditionointi',
      description: 'Erikoisharjoittelu kamppailuun: kestävyys, räjähtävyys ja tahdonvoima.',
    },
  ];

  const benefits = [
    'Itsepuolustustaidot ja itsevarmuus',
    'Fyysisen kunnon kokonaisvaltainen kehitys',
    'Mentaalinen kestävyys ja keskittymiskyky',
    'Stressin hallinta ja aggressioiden purku',
    'Sosiaalinen yhteisö ja tiimityöskentely',
    'Kilpailullinen toiminta halukkaille',
  ];

  const classes = [
    {
      name: 'Peruskurssi',
      level: 'Aloittelijat',
      duration: '60 min',
      description: 'Täydellinen aloituspaketti kamppailulajeihin. Opitaan perusteet turvallisesti.',
      schedule: 'Ma & Ke 18:00',
    },
    {
      name: 'Edistyneet',
      level: 'Keskitaso',
      duration: '90 min',
      description: 'Syvennytään tekniikoihin, sparraukseen ja kilpailuvalmennukseen.',
      schedule: 'Ti & To 19:00',
    },
    {
      name: 'Kilpailijat',
      level: 'Kilpailu',
      duration: '120 min',
      description: 'Intensiivinen valmennus kilpailijoille ja ammattilaisille.',
      schedule: 'Ma-Pe 17:00',
    },
  ];

  const schemaData = {
    name: 'Kamppailu',
    description: 'Kamppailuvalmennusta kaikille tasoille. Sparraus, iskutekniikat, paini ja kilpailuvalmennus ammattivalmentajien ohjauksessa.',
    serviceType: 'Combat Sports Training',
  };

  return (
    <section id="kamppailu" className="py-24 bg-neutral-900">
      <SchemaMarkup type="service" data={schemaData} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
            <Shield size={16} className="text-red-600" />
            <span className="text-red-600 text-sm font-semibold">Kamppailu</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Kamppailuvalmennusta Kaikille Tasoille
          </h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Opi tehokkaita kamppailutekniikoita, kehitä fyysistä kuntoasi ja testaa rajojasi turvallisessa ympäristössä. Valmennus sopii sekä aloittelijoille että kilpailijoille.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {disciplines.map((discipline, index) => {
            const Icon = discipline.icon;
            return (
              <div
                key={index}
                className="bg-neutral-950 border border-neutral-800 rounded-xl p-6 hover:border-red-600/50 transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 bg-red-600/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Icon className="text-red-600" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{discipline.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{discipline.description}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Trophy className="text-red-600" size={32} />
              <h3 className="text-2xl font-bold text-white">Miksi Kamppailu?</h3>
            </div>
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-neutral-300 leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-neutral-950 border border-neutral-800 rounded-xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Users className="text-red-600" size={32} />
              <h3 className="text-2xl font-bold text-white">Ammattivalmentajat</h3>
            </div>
            <p className="text-neutral-400 leading-relaxed mb-6">
              Valmentajamme ovat kokeneita kilpailijoita ja sertifioituja valmentajia useista kamppailulajeista. He ohjaavat turvallisesti ja motivoivasti kaikilla tasoilla.
            </p>
            <div className="bg-neutral-900 rounded-lg p-6 border-l-4 border-red-600">
              <p className="text-white font-semibold mb-2">
                "Turvallisuus on aina etusijalla"
              </p>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Käytämme laadukkaita suojavarusteita, valvomme harjoituksia tarkasti ja varmistamme, että jokainen harjoittelija tuntee olonsa turvalliseksi ja tuetuksi.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12">Ryhmätunnit</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {classes.map((cls, index) => (
              <div
                key={index}
                className="bg-neutral-950 border border-neutral-800 rounded-xl p-8 hover:border-red-600/50 transition-all duration-300"
              >
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-2xl font-bold text-white">{cls.name}</h4>
                    <span className="text-red-600 text-sm font-semibold">{cls.duration}</span>
                  </div>
                  <span className="inline-block bg-red-600/10 text-red-600 text-xs font-semibold px-3 py-1 rounded-full">
                    {cls.level}
                  </span>
                </div>
                <p className="text-neutral-400 text-sm leading-relaxed mb-6">{cls.description}</p>
                <div className="flex items-center space-x-2 text-neutral-300 text-sm">
                  <Target size={16} className="text-red-600" />
                  <span>{cls.schedule}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Tule Kokeilemaan Ilmaiseksi
          </h3>
          <p className="text-red-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Ensimmäinen tunti on ilmainen! Tule tutustumaan kamppailuvalmennukseemme ja koe itse, miksi niin monet ovat löytäneet intohimonsa kamppailulajeihin.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <CTAButton href="#yhteys" variant="secondary" size="lg">
              Varaa ilmainen kokeilu
              <ArrowRight size={20} className="ml-2" />
            </CTAButton>
            <CTAButton href="#tapahtumat" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-red-600">
              Katso workshopit
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}

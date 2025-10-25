import { Activity, Heart, Thermometer, Timer, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import CTAButton from '../components/CTAButton';
import SchemaMarkup from '../components/SchemaMarkup';

export default function PerformanceLab() {
  const features = [
    {
      icon: Heart,
      title: 'HRV-mittaukset',
      description: 'Seuraa hermostosi palautumista ja optimoi treenijaksojen intensiteetti.',
    },
    {
      icon: Thermometer,
      title: 'Lämpö- ja kylmäaltistus',
      description: 'Sauna ja kylmävesiallas palautumisen tehostamiseksi ja vastustuskyvyn parantamiseksi.',
    },
    {
      icon: Activity,
      title: 'Kehonkoostumusanalyysi',
      description: 'Seuraa kehosi muutoksia tarkasti InBody-mittauksilla.',
    },
    {
      icon: TrendingUp,
      title: 'Suorituskykytestit',
      description: 'Mittaa maksimivoimasi, aerobinen kapasiteetti ja räjähtävä voima.',
    },
    {
      icon: Zap,
      title: 'Hermostollinen treeni',
      description: 'Kehitä reaktionopeutta, koordinaatiota ja voimantuottoa erikoislaitteilla.',
    },
    {
      icon: Timer,
      title: 'Henkilökohtainen valmennus',
      description: 'Ammattivalmentaja ohjaa ja motivoi sinua kohti tavoitteitasi.',
    },
  ];

  const packages = [
    {
      name: 'Starter',
      price: '89',
      period: 'kerta',
      description: 'Täydellinen aloituspaketti tutustumiseen',
      features: [
        'Aloituskartoitus ja tavoitteiden määrittely',
        'Kehonkoostumusanalyysi',
        'HRV-mittaus ja analyysi',
        'Henkilökohtainen treenisuunnitelma',
        '1 ohjattu treeni',
      ],
    },
    {
      name: 'Performance',
      price: '299',
      period: 'kk',
      description: 'Suosituin valinta säännölliseen kehitykseen',
      features: [
        'Kaikki Starter-paketin edut',
        '8 ohjattua treeniä kuukaudessa',
        'Vapaa käyttö laitteisiin',
        'Sauna ja kylmäallas',
        'Viikkokatsaus ja treenisuunnitelman päivitys',
        'Ravinto-ohjeistus',
      ],
      popular: true,
    },
    {
      name: 'Elite',
      price: '599',
      period: 'kk',
      description: 'Maksimaalinen tuki kilpaurheilijoille',
      features: [
        'Kaikki Performance-paketin edut',
        'Rajaton määrä ohjattuja treenejä',
        'Mentaalivalmennus 2x/kk',
        'Kilpailuun valmistautuminen',
        'Prioriteettiajanvaraus',
        'Henkilökohtainen ravintovalmentaja',
      ],
    },
  ];

  const schemaData = {
    name: 'Performance Lab',
    description: 'Modernit tilat ja laitteet suorituskyvyn optimointiin. Henkilökohtainen valmennus, HRV-seuranta ja palautumisen tehostaminen.',
    serviceType: 'Performance Training',
  };

  return (
    <section id="performance-lab" className="py-24 bg-neutral-950">
      <SchemaMarkup type="service" data={schemaData} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
            <Zap size={16} className="text-red-600" />
            <span className="text-red-600 text-sm font-semibold">Performance Lab</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Huipputason Treeni- ja Palautumistila
          </h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Modernit tilat ja laitteet suorituskyvyn optimointiin. Yhdistämme fyysisen treenin, hermostollisen palautumisen ja datan hyödyntämisen kokonaisvaltaiseksi kehitysprosessiksi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:border-red-600/50 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-red-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12">Valitse Sopiva Paketti</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-neutral-900 border rounded-xl p-8 ${
                  pkg.popular
                    ? 'border-red-600 shadow-lg shadow-red-600/20'
                    : 'border-neutral-800'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-red-600 text-white text-sm font-semibold px-4 py-1 rounded-full">
                      Suosituin
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h4 className="text-2xl font-bold text-white mb-2">{pkg.name}</h4>
                  <p className="text-neutral-400 text-sm mb-4">{pkg.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-white">{pkg.price}</span>
                    <span className="text-neutral-400 ml-2">€/{pkg.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <div className="w-1.5 h-1.5 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-neutral-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <CTAButton
                  href="#yhteys"
                  variant={pkg.popular ? 'primary' : 'outline'}
                  size="md"
                  className="w-full"
                >
                  Aloita nyt
                </CTAButton>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Kokeile Performance Labia Ilmaiseksi
          </h3>
          <p className="text-neutral-400 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Varaa maksuton tutustumiskäynti ja näe omin silmin, miten voimme auttaa sinua saavuttamaan tavoitteesi.
          </p>
          <CTAButton href="#yhteys" variant="primary" size="lg">
            Varaa ilmainen tutustuminen
            <ArrowRight size={20} className="ml-2" />
          </CTAButton>
        </div>
      </div>
    </section>
  );
}

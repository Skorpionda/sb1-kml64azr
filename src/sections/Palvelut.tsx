import { Brain, Dumbbell, Activity, Users, ArrowRight } from 'lucide-react';
import CTAButton from '../components/CTAButton';

export default function Palvelut() {
  const services = [
    {
      icon: Brain,
      title: 'Mentaalivalmennus',
      description: 'Kehitä mentaalista kestävyyttä, visualisointia ja kilpailullista asennetta. Yksilö- ja ryhmävalmennusta.',
      features: [
        'Henkilökohtainen mentaalivalmennus',
        'Visualisointi- ja mindfulness-harjoitukset',
        'Kilpailujännityksen hallinta',
        'Tavoitteiden asettaminen ja seuranta',
      ],
    },
    {
      icon: Dumbbell,
      title: 'Fyysinen Treeni',
      description: 'Räätälöity treeniohjelma tavoitteisiisi. Voima, kestävyys, liikkuvuus ja urheilulajispesifi harjoittelu.',
      features: [
        'Henkilökohtainen treeniohjelma',
        'Voimaharjoittelu ja kondition parantaminen',
        'Liikkuvuus ja toiminnallinen harjoittelu',
        'Lajikohtainen erikoisvalmennus',
      ],
    },
    {
      icon: Activity,
      title: 'Hermostollinen Palautuminen',
      description: 'Optimoi palautuminen ja suorituskyky modernein menetelmin. HRV-seuranta, kylmäaltistus ja palautumisen arviointi.',
      features: [
        'HRV-mittaukset ja seuranta',
        'Kylmä- ja lämpöaltistus',
        'Hengitysharjoitukset',
        'Palautumisen optimointi',
      ],
    },
    {
      icon: Users,
      title: 'Kilpailullinen Tekeminen',
      description: 'Valmistaudu kilpailuihin ammattimaisesti. Kilpailusuunnitelma, taktiikka ja mentaalinen valmistautuminen.',
      features: [
        'Kilpailuun valmistautuminen',
        'Taktiikan suunnittelu',
        'Kilpailupäivän rutiinit',
        'Kilpailuanalyysi ja kehitys',
      ],
    },
  ];

  return (
    <section id="palvelut" className="py-24 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Palvelumme
          </h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Kattava valikoima palveluita kilpailulliselle urheilijalle. Yhdistämme mentaalisen, fyysisen ja hermostollisen valmennuksen kokonaisvaltaiseksi kehityspoluksi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-neutral-950 border border-neutral-800 rounded-xl p-8 hover:border-red-600/50 transition-all duration-300 group"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-14 h-14 bg-red-600/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-red-600/20 transition-colors">
                    <Icon className="text-red-600" size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                    <p className="text-neutral-400 leading-relaxed">{service.description}</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <div className="w-1.5 h-1.5 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-neutral-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Aloita matka kohti menestystä
          </h3>
          <p className="text-red-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Varaa maksuton aloituskartoitus ja keskustellaan tavoitteistasi. Räätälöimme sinulle yksilöllisen suunnitelman menestykseen.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <CTAButton href="#yhteys" variant="secondary" size="lg">
              Varaa aloituskartoitus
              <ArrowRight size={20} className="ml-2" />
            </CTAButton>
            <CTAButton href="#performance-lab" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-red-600">
              Tutustu Performance Lab
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}

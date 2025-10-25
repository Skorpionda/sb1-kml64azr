import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { supabase, ContactSubmission } from '../lib/supabase';

export default function Yhteys() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    submission_type: 'aloituskartoitus',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const submission: ContactSubmission = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
      submission_type: formData.submission_type,
    };

    const { error } = await supabase.from('contact_submissions').insert([submission]);

    if (error) {
      setSubmitStatus('error');
    } else {
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        submission_type: 'aloituskartoitus',
      });
    }

    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="yhteys" className="py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
            <Mail size={16} className="text-red-600" />
            <span className="text-red-600 text-sm font-semibold">Yhteys & Ajanvaraus</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Ota Yhteyttä
          </h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Varaa maksuton aloituskartoitus tai kysy lisätietoja palveluistamme. Vastaamme viesteihin 24 tunnin kuluessa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-white mb-6">Yhteystiedot</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-red-600" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Osoite</h4>
                    <p className="text-neutral-400">
                      Helsinkinkatu 15<br />
                      00100 Helsinki
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="text-red-600" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Puhelin</h4>
                    <a href="tel:+358401234567" className="text-neutral-400 hover:text-white transition-colors">
                      +358 40 123 4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-red-600" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Sähköposti</h4>
                    <a href="mailto:info@menestyksentekijat.fi" className="text-neutral-400 hover:text-white transition-colors">
                      info@menestyksentekijat.fi
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Aukioloajat</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-neutral-300">
                  <span>Maanantai - Perjantai</span>
                  <span className="font-semibold">06:00 - 21:00</span>
                </div>
                <div className="flex justify-between text-neutral-300">
                  <span>Lauantai</span>
                  <span className="font-semibold">08:00 - 18:00</span>
                </div>
                <div className="flex justify-between text-neutral-300">
                  <span>Sunnuntai</span>
                  <span className="font-semibold">10:00 - 16:00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Lähetä Viesti</h3>

            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-600/10 border border-green-600/20 rounded-lg flex items-center space-x-3">
                <CheckCircle className="text-green-600" size={24} />
                <p className="text-green-600">
                  Kiitos viestistäsi! Otamme sinuun yhteyttä pian.
                </p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-600/10 border border-red-600/20 rounded-lg">
                <p className="text-red-600">
                  Viestin lähettäminen epäonnistui. Yritä uudelleen tai soita meille.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-medium mb-2">
                  Nimi <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                  placeholder="Nimesi"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  Sähköposti <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                  placeholder="esimerkki@email.fi"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-white font-medium mb-2">
                  Puhelinnumero
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                  placeholder="+358 40 123 4567"
                />
              </div>

              <div>
                <label htmlFor="submission_type" className="block text-white font-medium mb-2">
                  Aihe <span className="text-red-600">*</span>
                </label>
                <select
                  id="submission_type"
                  name="submission_type"
                  value={formData.submission_type}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all"
                >
                  <option value="aloituskartoitus">Aloituskartoitus</option>
                  <option value="tapahtuma">Ilmoittautuminen tapahtumaan</option>
                  <option value="kauppa">Tuotetilaus</option>
                  <option value="uutiskirje">Uutiskirjeen tilaus</option>
                  <option value="general">Yleinen kysymys</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  Viesti <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all resize-none"
                  placeholder="Kerro meille tavoitteistasi ja miten voimme auttaa..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-red-600 hover:bg-red-700 disabled:bg-neutral-700 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Lähetetään...</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Lähetä Viesti</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

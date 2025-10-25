import { useEffect, useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { supabase, Testimonial } from '../lib/supabase';
import SchemaMarkup from '../components/SchemaMarkup';

export default function Asiakaspalautteet() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('approved', true)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setTestimonials(data);
    }
    setLoading(false);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        size={20}
        className={index < rating ? 'text-yellow-500 fill-yellow-500' : 'text-neutral-600'}
      />
    ));
  };

  const calculateAverageRating = () => {
    if (testimonials.length === 0) return 0;
    const sum = testimonials.reduce((acc, t) => acc + t.rating, 0);
    return (sum / testimonials.length).toFixed(1);
  };

  return (
    <section id="asiakaspalautteet" className="py-24 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
            <Star size={16} className="text-red-600 fill-red-600" />
            <span className="text-red-600 text-sm font-semibold">Asiakaspalautteet</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Mitä Asiakkaamme Sanovat
          </h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Asiakkaamme menestys on meidän menestystämme. Lue, mitä asiakkaamme kertovat kokemuksistaan ja saavutuksistaan kanssamme.
          </p>

          {testimonials.length > 0 && (
            <div className="flex items-center justify-center space-x-2 mt-8">
              <div className="flex items-center space-x-1">
                {renderStars(5)}
              </div>
              <span className="text-2xl font-bold text-white">{calculateAverageRating()}</span>
              <span className="text-neutral-400">/ 5.0</span>
              <span className="text-neutral-500">({testimonials.length} arvostelua)</span>
            </div>
          )}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-neutral-400 mt-4">Ladataan palautteita...</p>
          </div>
        ) : testimonials.length === 0 ? (
          <div className="text-center py-12 bg-neutral-950 rounded-xl border border-neutral-800">
            <Quote size={48} className="text-neutral-600 mx-auto mb-4" />
            <p className="text-neutral-400 text-lg">Ei palautteita tällä hetkellä.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-neutral-950 border border-neutral-800 rounded-xl p-8 hover:border-red-600/50 transition-all duration-300 relative"
              >
                <SchemaMarkup type="review" data={testimonial} />

                <div className="absolute top-6 right-6 text-red-600/20">
                  <Quote size={48} />
                </div>

                <div className="relative">
                  <div className="flex items-center space-x-4 mb-4">
                    {testimonial.image_url ? (
                      <img
                        src={testimonial.image_url}
                        alt={testimonial.client_name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-red-600"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-xl">
                        {testimonial.client_name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h3 className="text-white font-semibold text-lg">{testimonial.client_name}</h3>
                      {testimonial.service_type && (
                        <p className="text-neutral-500 text-sm">{testimonial.service_type}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 mb-4">
                    {renderStars(testimonial.rating)}
                  </div>

                  <p className="text-neutral-300 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Liity Menestyjien Joukkoon
          </h3>
          <p className="text-red-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Yli 500 tyytyväistä asiakasta on jo saavuttanut tavoitteensa kanssamme. Sinä voit olla seuraava menestystarina!
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <div className="text-5xl font-bold text-white mb-2">500+</div>
              <p className="text-red-100">Tyytyväistä asiakasta</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">95%</div>
              <p className="text-red-100">Suosittelee meitä</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">5.0</div>
              <p className="text-red-100">Keskiarvo arvostelu</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

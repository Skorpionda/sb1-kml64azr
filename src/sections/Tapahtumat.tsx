import { useEffect, useState } from 'react';
import { Calendar, MapPin, Users, Euro, ArrowRight } from 'lucide-react';
import { supabase, Event } from '../lib/supabase';
import CTAButton from '../components/CTAButton';
import SchemaMarkup from '../components/SchemaMarkup';

export default function Tapahtumat() {
  const [events, setEvents] = useState<Event[]>([]);
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'completed'>('upcoming');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, [filter]);

  const fetchEvents = async () => {
    setLoading(true);
    let query = supabase.from('events').select('*').order('start_date', { ascending: true });

    if (filter !== 'all') {
      query = query.eq('status', filter);
    }

    const { data, error } = await query;

    if (!error && data) {
      setEvents(data);
    }
    setLoading(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fi-FI', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('fi-FI', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <section id="tapahtumat" className="py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
            <Calendar size={16} className="text-red-600" />
            <span className="text-red-600 text-sm font-semibold">Tapahtumat</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Tulevat Tapahtumat
          </h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Osallistu workshoppeihin, intensiivikursseille ja erikoistapahtumiin. Kehitä taitojasi ja verkostoidu muiden harrastajien kanssa.
          </p>
        </div>

        <div className="flex items-center justify-center space-x-4 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-red-600 text-white'
                : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            Kaikki
          </button>
          <button
            onClick={() => setFilter('upcoming')}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              filter === 'upcoming'
                ? 'bg-red-600 text-white'
                : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            Tulevat
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              filter === 'completed'
                ? 'bg-red-600 text-white'
                : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            Menneet
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-neutral-400 mt-4">Ladataan tapahtumia...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-12 bg-neutral-900 rounded-xl border border-neutral-800">
            <Calendar size={48} className="text-neutral-600 mx-auto mb-4" />
            <p className="text-neutral-400 text-lg">Ei tapahtumia tällä hetkellä.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-red-600/50 transition-all duration-300 group"
              >
                <SchemaMarkup type="event" data={event} />

                {event.image_url && (
                  <div className="h-48 bg-neutral-800 overflow-hidden">
                    <img
                      src={event.image_url}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        event.status === 'upcoming'
                          ? 'bg-green-600/10 text-green-600'
                          : event.status === 'completed'
                          ? 'bg-neutral-700 text-neutral-400'
                          : 'bg-red-600/10 text-red-600'
                      }`}
                    >
                      {event.status === 'upcoming' ? 'Tulossa' : event.status === 'completed' ? 'Päättynyt' : 'Peruttu'}
                    </span>
                    {event.price > 0 && (
                      <div className="flex items-center space-x-1 text-red-600 font-semibold">
                        <Euro size={16} />
                        <span>{event.price}</span>
                      </div>
                    )}
                    {event.price === 0 && (
                      <span className="text-green-600 font-semibold text-sm">Ilmainen</span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 leading-tight">{event.title}</h3>

                  <p className="text-neutral-400 text-sm mb-4 leading-relaxed line-clamp-3">
                    {event.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-start space-x-3">
                      <Calendar size={16} className="text-red-600 mt-1 flex-shrink-0" />
                      <div className="text-sm">
                        <p className="text-neutral-300">{formatDate(event.start_date)}</p>
                        <p className="text-neutral-500">
                          {formatTime(event.start_date)} - {formatTime(event.end_date)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <MapPin size={16} className="text-red-600 mt-1 flex-shrink-0" />
                      <span className="text-neutral-300 text-sm">{event.location}</span>
                    </div>
                    {event.max_participants > 0 && (
                      <div className="flex items-start space-x-3">
                        <Users size={16} className="text-red-600 mt-1 flex-shrink-0" />
                        <span className="text-neutral-300 text-sm">Max {event.max_participants} osallistujaa</span>
                      </div>
                    )}
                  </div>

                  {event.status === 'upcoming' && (
                    <CTAButton href="#yhteys" variant="outline" size="sm" className="w-full">
                      Ilmoittaudu
                    </CTAButton>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Haluatko Ilmoituksen Uusista Tapahtumista?
          </h3>
          <p className="text-neutral-400 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Tilaa uutiskirje ja saat tiedon uusista tapahtumista, workshopeista ja erikoistarjouksista ensimmäisten joukossa.
          </p>
          <CTAButton href="#yhteys" variant="primary" size="lg">
            Tilaa uutiskirje
            <ArrowRight size={20} className="ml-2" />
          </CTAButton>
        </div>
      </div>
    </section>
  );
}

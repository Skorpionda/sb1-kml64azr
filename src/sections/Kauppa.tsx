import { useEffect, useState } from 'react';
import { ShoppingCart, Check, Package, ArrowRight } from 'lucide-react';
import { supabase, Product } from '../lib/supabase';
import CTAButton from '../components/CTAButton';
import SchemaMarkup from '../components/SchemaMarkup';

export default function Kauppa() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setProducts(data);
    }
    setLoading(false);
  };

  return (
    <section id="kauppa" className="py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
            <ShoppingCart size={16} className="text-red-600" />
            <span className="text-red-600 text-sm font-semibold">Kauppa</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Tuotteet Menestyjille
          </h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Laadukkaita tuotteita, jotka tukevat tavoitteidesi saavuttamista. Kaikki tuotteet on suunniteltu huippu-urheilijoiden tarpeisiin.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-neutral-400 mt-4">Ladataan tuotteita...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12 bg-neutral-900 rounded-xl border border-neutral-800">
            <Package size={48} className="text-neutral-600 mx-auto mb-4" />
            <p className="text-neutral-400 text-lg">Ei tuotteita tällä hetkellä.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-red-600/50 transition-all duration-300 group flex flex-col"
              >
                <SchemaMarkup type="product" data={product} />

                {product.image_url && (
                  <div className="h-64 bg-neutral-800 overflow-hidden">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-white">{product.name}</h3>
                    {product.in_stock ? (
                      <div className="flex items-center space-x-1 text-green-600 text-sm">
                        <Check size={16} />
                        <span>Varastossa</span>
                      </div>
                    ) : (
                      <span className="text-red-600 text-sm font-semibold">Loppu</span>
                    )}
                  </div>

                  <p className="text-neutral-400 text-sm mb-6 leading-relaxed flex-grow">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                    <div className="text-3xl font-bold text-white">
                      {product.price.toFixed(2)} €
                    </div>
                    <CTAButton
                      href="#yhteys"
                      variant={product.in_stock ? 'primary' : 'outline'}
                      size="sm"
                      className={!product.in_stock ? 'opacity-50 cursor-not-allowed' : ''}
                    >
                      {product.in_stock ? 'Osta nyt' : 'Ilmoita saapuessa'}
                    </CTAButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Package className="text-red-600" size={24} />
            </div>
            <h3 className="text-white font-semibold mb-2">Nopea Toimitus</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Toimitamme tilaukset 2-5 arkipäivässä suoraan kotiovellesi.
            </p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Check className="text-red-600" size={24} />
            </div>
            <h3 className="text-white font-semibold mb-2">Laadukkaat Tuotteet</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Kaikki tuotteemme on testattu ja hyväksytty ammattilaistemme toimesta.
            </p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="text-red-600" size={24} />
            </div>
            <h3 className="text-white font-semibold mb-2">14 Päivän Palautusoikeus</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Voit palauttaa tuotteen 14 päivän kuluessa, jos se ei vastaa odotuksiasi.
            </p>
          </div>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 sm:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-white mb-4">
              Menestyjän Vihko - Bestseller
            </h3>
            <p className="text-neutral-400 text-lg mb-6 leading-relaxed">
              Menestyjän Vihko on suosituin tuotteemme. Se auttaa sinua asettamaan tavoitteita, seuraamaan edistymistä ja reflektoimaan oppimistasi. Täydellinen kumppani matkallesi kohti menestystä.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <CTAButton href="#yhteys" variant="primary" size="lg">
                Osta Menestyjän Vihko
                <ArrowRight size={20} className="ml-2" />
              </CTAButton>
              <CTAButton href="#yhteys" variant="outline" size="lg">
                Kysy lisätietoja
              </CTAButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

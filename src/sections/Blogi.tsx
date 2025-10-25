import { useEffect, useState } from 'react';
import { BookOpen, Clock, User, ArrowRight, Tag } from 'lucide-react';
import { supabase, BlogPost } from '../lib/supabase';
import CTAButton from '../components/CTAButton';
import SchemaMarkup from '../components/SchemaMarkup';

export default function Blogi() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
    fetchCategories();
  }, [selectedCategory]);

  const fetchPosts = async () => {
    setLoading(true);
    let query = supabase
      .from('blog_posts')
      .select('*')
      .order('published_at', { ascending: false });

    if (selectedCategory !== 'all') {
      query = query.eq('category', selectedCategory);
    }

    const { data, error } = await query;

    if (!error && data) {
      setPosts(data);
    }
    setLoading(false);
  };

  const fetchCategories = async () => {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('category');

    if (!error && data) {
      const uniqueCategories = Array.from(new Set(data.map(item => item.category)));
      setCategories(uniqueCategories);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fi-FI', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const estimateReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min lukuaika`;
  };

  return (
    <section id="blogi" className="py-24 bg-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
            <BookOpen size={16} className="text-red-600" />
            <span className="text-red-600 text-sm font-semibold">Blogi & Vinkit</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Oppaat ja Vinkit Menestyjille
          </h2>
          <p className="text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Tutustu artikkeleihmme ja opi ammattivalmentajien vinkeistä. Syvennymme mentaalivalmennukseen, ravintoon, palautumiseen ja suorituskyvyn optimointiin.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2 rounded-lg font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-red-600 text-white'
                : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            Kaikki
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-red-600 text-white'
                  : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-neutral-400 mt-4">Ladataan artikkeleita...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12 bg-neutral-950 rounded-xl border border-neutral-800">
            <BookOpen size={48} className="text-neutral-600 mx-auto mb-4" />
            <p className="text-neutral-400 text-lg">Ei artikkeleita tällä hetkellä.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden hover:border-red-600/50 transition-all duration-300 group flex flex-col"
              >
                <SchemaMarkup type="article" data={post} />

                {post.image_url && (
                  <div className="h-48 bg-neutral-800 overflow-hidden">
                    <img
                      src={post.image_url}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="inline-flex items-center space-x-1 bg-red-600/10 text-red-600 text-xs font-semibold px-3 py-1 rounded-full">
                      <Tag size={12} />
                      <span>{post.category}</span>
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-red-600 transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-neutral-400 text-sm mb-4 leading-relaxed line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-neutral-500 pt-4 border-t border-neutral-800">
                    <div className="flex items-center space-x-2">
                      <User size={14} />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock size={14} />
                      <span>{estimateReadingTime(post.content)}</span>
                    </div>
                  </div>

                  <div className="text-neutral-500 text-xs mt-2">
                    {formatDate(post.published_at)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-8 sm:p-12 text-center">
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Älä Missaa Uusia Artikkeleita
          </h3>
          <p className="text-red-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Tilaa uutiskirje ja saat uusimmat vinkit ja artikkelit suoraan sähköpostiisi. Ilmainen sisältö menestyjille!
          </p>
          <CTAButton href="#yhteys" variant="secondary" size="lg">
            Tilaa uutiskirje
            <ArrowRight size={20} className="ml-2" />
          </CTAButton>
        </div>
      </div>
    </section>
  );
}

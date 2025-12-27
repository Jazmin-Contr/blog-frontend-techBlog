import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PostCard } from '../components/PostCard';
import { PostCardSkeleton } from '../components/Skeleton';
import { postsApi } from '../api';
import type { Post } from '../types';
import { 
  Search, TrendingUp, Clock, Users, ArrowRight, 
  Sparkles, Zap, BookOpen, Code, Cloud, Smartphone, Shield, Brain
} from 'lucide-react';

const categories = [
  { name: 'Inteligencia Artificial', icon: Brain, color: 'from-purple-500 to-pink-500' },
  { name: 'Cloud Computing', icon: Cloud, color: 'from-blue-500 to-cyan-500' },
  { name: 'Desarrollo Web', icon: Code, color: 'from-green-500 to-emerald-500' },
  { name: 'Mobile', icon: Smartphone, color: 'from-orange-500 to-red-500' },
  { name: 'Ciberseguridad', icon: Shield, color: 'from-red-500 to-rose-500' },
];

export function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [visiblePosts, setVisiblePosts] = useState(6);

  useEffect(() => {
    loadPosts();
  }, []);

  useEffect(() => {
    filterPosts();
  }, [posts, searchTerm, selectedCategory]);

  const loadPosts = async () => {
    try {
      setIsLoading(true);
      const data = await postsApi.getAll();
      setPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar posts');
    } finally {
      setIsLoading(false);
    }
  };

  const filterPosts = () => {
    let filtered = [...posts];

    if (searchTerm) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.authorName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter((post) => post.category === selectedCategory);
    }

    setFilteredPosts(filtered);
    setVisiblePosts(6);
  };

  const loadMore = () => {
    setVisiblePosts(prev => prev + 6);
  };

  const uniqueCategories = [...new Set(posts.map((post) => post.category))];
  const featuredPost = posts[0];
  const recentPosts = posts.slice(1, 4);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-purple-800" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>Plataforma de contenido tech #1 en Perú</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-slide-up">
              Descubre el futuro de la
              <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                tecnología
              </span>
            </h1>
            
            <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto animate-slide-up animation-delay-100">
              Artículos, tutoriales y noticias sobre desarrollo, IA, cloud y más. 
              Únete a nuestra comunidad de +10,000 desarrolladores.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto animate-slide-up animation-delay-200">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-300" />
                <div className="relative flex items-center">
                  <Search className="absolute left-4 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Buscar posts, autores o tecnologías..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-800 dark:text-white bg-white dark:bg-gray-800 placeholder-gray-400 focus:ring-4 focus:ring-primary-300 dark:focus:ring-primary-600 outline-none shadow-xl transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-12 animate-fade-in animation-delay-300">
              {[
                { icon: BookOpen, value: `${posts.length}+`, label: 'Artículos' },
                { icon: Users, value: '10K+', label: 'Lectores' },
                { icon: TrendingUp, value: '50K+', label: 'Visitas/mes' },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-3 text-white/90">
                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-2xl font-bold">{value}</p>
                    <p className="text-sm text-primary-200">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wave SVG */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" className="fill-gray-50 dark:fill-gray-900"/>
          </svg>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 -mt-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map(({ name, icon: Icon, color }, index) => (
            <button
              key={name}
              onClick={() => setSelectedCategory(selectedCategory === name ? '' : name)}
              className={`
                group relative overflow-hidden rounded-xl p-4 transition-all duration-300 transform hover:scale-105
                ${selectedCategory === name 
                  ? 'ring-2 ring-primary-500 shadow-lg' 
                  : 'hover:shadow-lg'
                }
              `}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-10 group-hover:opacity-20 transition-opacity`} />
              <div className="relative flex flex-col items-center gap-2 text-center">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{name}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Post */}
      {!isLoading && featuredPost && !searchTerm && !selectedCategory && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex items-center gap-2 mb-8">
            <Zap className="w-6 h-6 text-yellow-500" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Destacado</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Link 
              to={`/post/${featuredPost.id}`}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 to-purple-700 p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/20 mb-4">
                  {featuredPost.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:translate-x-2 transition-transform">
                  {featuredPost.title}
                </h3>
                <p className="text-primary-100 mb-6 line-clamp-3">
                  {featuredPost.content}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      {featuredPost.authorName[0]}
                    </div>
                    <span className="text-sm">{featuredPost.authorName}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>

            <div className="space-y-4">
              {recentPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/post/${post.id}`}
                  className="group flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-1">
                      {post.title}
                    </h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mt-1">
                      {post.content}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                      <Clock className="w-3 h-3" />
                      <span>{post.daysSincePublished === 0 ? 'Hoy' : `Hace ${post.daysSincePublished} días`}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        {/* Filter Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {selectedCategory ? selectedCategory : searchTerm ? 'Resultados de búsqueda' : 'Todos los artículos'}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'artículo encontrado' : 'artículos encontrados'}
            </p>
          </div>
          
          {(selectedCategory || searchTerm) && (
            <button
              onClick={() => { setSelectedCategory(''); setSearchTerm(''); }}
              className="px-4 py-2 text-sm font-medium text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedCategory('')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedCategory === ''
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            Todos
          </button>
          {uniqueCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <PostCardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">😕</span>
            </div>
            <p className="text-red-500 mb-4">{error}</p>
            <button
              onClick={loadPosts}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Reintentar
            </button>
          </div>
        ) : filteredPosts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.slice(0, visiblePosts).map((post, index) => (
                <div
                  key={post.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${(index % 6) * 100}ms` }}
                >
                  <PostCard post={post} />
                </div>
              ))}
            </div>
            
            {visiblePosts < filteredPosts.length && (
              <div className="text-center mt-12">
                <button
                  onClick={loadMore}
                  className="px-8 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  Cargar más artículos
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-lg">No se encontraron artículos</p>
            <p className="text-gray-400 dark:text-gray-500 mt-2">Intenta con otros términos de búsqueda</p>
          </div>
        )}
      </section>

      {/* Newsletter CTA */}
      <section className="bg-gradient-to-r from-primary-600 to-purple-700 dark:from-primary-800 dark:to-purple-900">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            ¿No quieres perderte ningún artículo?
          </h2>
          <p className="text-primary-100 mb-8">
            Suscríbete a nuestro newsletter y recibe lo mejor del contenido tech cada semana.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="px-6 py-3 bg-white text-primary-700 rounded-xl font-medium hover:bg-primary-50 transition-colors shadow-lg">
              Suscribirse
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

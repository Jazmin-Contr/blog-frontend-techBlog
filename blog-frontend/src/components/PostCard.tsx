import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar,  Tag, ArrowRight, Heart, MessageCircle, Share2, Bookmark } from 'lucide-react';
import type { Post } from '../types';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 100) + 10);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getCategoryStyle = (category: string) => {
    const styles: Record<string, { bg: string; text: string; gradient: string }> = {
      'Inteligencia Artificial': { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-400', gradient: 'from-purple-500 to-pink-500' },
      'Cloud Computing': { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', gradient: 'from-blue-500 to-cyan-500' },
      'Desarrollo Web': { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', gradient: 'from-green-500 to-emerald-500' },
      'Mobile': { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400', gradient: 'from-orange-500 to-red-500' },
      'Ciberseguridad': { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', gradient: 'from-red-500 to-rose-500' },
      'default': { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', gradient: 'from-gray-500 to-gray-600' },
    };
    return styles[category] || styles.default;
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsBookmarked(!isBookmarked);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.content.substring(0, 100),
        url: window.location.origin + `/post/${post.id}`,
      });
    }
  };

  const categoryStyle = getCategoryStyle(post.category);

  return (
    <article className="group bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-100 dark:border-gray-700">
      {/* Header Gradient */}
      <div className={`h-2 bg-gradient-to-r ${categoryStyle.gradient}`} />

      {/* Content */}
      <div className="p-6">
        {/* Top Row */}
        <div className="flex items-center justify-between mb-4">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${categoryStyle.bg} ${categoryStyle.text}`}>
            <Tag className="w-3 h-3" />
            {post.category}
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {post.daysSincePublished === 0
              ? '🔥 Nuevo'
              : post.daysSincePublished === 1
              ? 'Ayer'
              : `Hace ${post.daysSincePublished} días`}
          </span>
        </div>

        {/* Title */}
        <Link to={`/post/${post.id}`}>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300 line-clamp-2">
            {post.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3 text-sm leading-relaxed">
          {post.content}
        </p>

        {/* Author & Date */}
        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-medium">
              {post.authorName.split(' ').map(n => n[0]).join('')}
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{post.authorName}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(post.publishDate)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-all duration-300 ${
                isLiked 
                  ? 'text-red-500 bg-red-50 dark:bg-red-900/20' 
                  : 'text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
              }`}
            >
              <Heart className={`w-4 h-4 transition-transform ${isLiked ? 'fill-current scale-110' : ''}`} />
              <span className="text-xs font-medium">{likeCount}</span>
            </button>
            
            <Link
              to={`/post/${post.id}#comments`}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-xs font-medium">{Math.floor(Math.random() * 20)}</span>
            </Link>
            
            <button
              onClick={handleShare}
              className="p-1.5 rounded-lg text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
            >
              <Share2 className="w-4 h-4" />
            </button>
            
            <button
              onClick={handleBookmark}
              className={`p-1.5 rounded-lg transition-all ${
                isBookmarked 
                  ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' 
                  : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-900/20'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>

          <Link
            to={`/post/${post.id}`}
            className="flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 group/link"
          >
            <span>Leer más</span>
            <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
}

import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { postsApi, commentsApi } from '../api';
import type { Post, Comment } from '../types';
import {
  Calendar,
  User,
  Tag,
  ArrowLeft,
  Loader2,
  Trash2,
  Edit,
  MessageCircle,
  Send,
} from 'lucide-react';
import toast from 'react-hot-toast';

export function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, token, isAuthenticated } = useAuth();

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [commentAuthor, setCommentAuthor] = useState('');
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  useEffect(() => {
    if (id) {
      loadPost();
      loadComments();
    }
  }, [id]);

  const loadPost = async () => {
    try {
      setIsLoading(true);
      const data = await postsApi.getById(Number(id));
      setPost(data);
    } catch (err) {
      toast.error('Error al cargar el post');
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  const loadComments = async () => {
    try {
      const data = await commentsApi.getByPost(Number(id));
      setComments(data);
    } catch (err) {
      console.error('Error al cargar comentarios:', err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('¿Estás seguro de eliminar este post?')) return;

    setIsDeleting(true);
    try {
      await postsApi.delete(Number(id), token!);
      toast.success('Post eliminado correctamente');
      navigate('/');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al eliminar');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newComment.trim()) {
      toast.error('El comentario no puede estar vacío');
      return;
    }

    const authorName = isAuthenticated
      ? `${user?.firstName} ${user?.lastName}`
      : commentAuthor || 'Anónimo';

    setIsSubmittingComment(true);
    try {
      await commentsApi.create({
        content: newComment,
        postId: Number(id),
        userName: authorName,
        commentDate: new Date().toISOString(),
      });
      toast.success('Comentario publicado');
      setNewComment('');
      setCommentAuthor('');
      loadComments();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al comentar');
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    if (!window.confirm('¿Eliminar este comentario?')) return;

    try {
      await commentsApi.delete(commentId, token!);
      toast.success('Comentario eliminado');
      loadComments();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al eliminar');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const canModifyPost =
    isAuthenticated && (user?.role === 'Admin' || user?.role === 'Author');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Post no encontrado</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-primary-600 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Volver al inicio</span>
        </Link>

        {/* Post Card */}
        <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="h-2 bg-gradient-to-r from-primary-500 to-primary-700" />

          <div className="p-8">
            {/* Category & Actions */}
            <div className="flex items-center justify-between mb-6">
              <span className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
                <Tag size={14} className="mr-2" />
                {post.category}
              </span>

              {canModifyPost && (
                <div className="flex items-center space-x-2">
                  <Link
                    to={`/edit-post/${post.id}`}
                    className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    <Edit size={20} />
                  </Link>
                  <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                  >
                    {isDeleting ? (
                      <Loader2 size={20} className="animate-spin" />
                    ) : (
                      <Trash2 size={20} />
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-gray-500 mb-8 pb-8 border-b">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                  <User size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-700">{post.authorName}</p>
                  <p className="text-sm">Autor</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar size={18} />
                <span>{formatDate(post.publishDate)}</span>
              </div>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {post.content}
              </p>
            </div>
          </div>
        </article>

        {/* Comments Section */}
        <section className="mt-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <MessageCircle className="mr-3 text-primary-600" />
              Comentarios ({comments.length})
            </h2>

            {/* Comment Form */}
            <form onSubmit={handleSubmitComment} className="mb-8">
              {!isAuthenticated && (
                <input
                  type="text"
                  value={commentAuthor}
                  onChange={(e) => setCommentAuthor(e.target.value)}
                  placeholder="Tu nombre (opcional)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              )}
              <div className="flex gap-3">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Escribe un comentario..."
                  rows={3}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
                />
                <button
                  type="submit"
                  disabled={isSubmittingComment}
                  className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 self-end"
                >
                  {isSubmittingComment ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <Send size={20} />
                  )}
                </button>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-4">
              {comments.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  No hay comentarios aún. ¡Sé el primero en comentar!
                </p>
              ) : (
                comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="p-4 bg-gray-50 rounded-lg border border-gray-100"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                          <User size={18} className="text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            {comment.userName || 'Anónimo'}
                          </p>
                          <p className="text-sm text-gray-500">
                            {formatDate(comment.commentDate)}
                          </p>
                        </div>
                      </div>
                      {canModifyPost && (
                        <button
                          onClick={() => handleDeleteComment(comment.id)}
                          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                    <p className="mt-3 text-gray-700">{comment.content}</p>
                    {comment.status === 'Pending' && (
                      <span className="mt-2 inline-block text-xs text-yellow-600 bg-yellow-100 px-2 py-1 rounded">
                        Pendiente de aprobación
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

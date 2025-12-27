import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { postsApi, authorsApi } from '../api';
import type { Author } from '../types';
import { ArrowLeft, Loader2, FileText, Tag, User } from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORIES = [
  'Tecnología',
  'Noticias',
  'Tutoriales',
  'Entretenimiento',
  'General',
];

export function CreatePostPage() {
  const { id } = useParams<{ id: string }>();
  const isEditing = !!id;
  const navigate = useNavigate();
  const { user, token, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    title: '',
    category: 'General',
    content: '',
    authorId: 0,
  });
  const [authors, setAuthors] = useState<Author[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(isEditing);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Debes iniciar sesión');
      navigate('/login');
      return;
    }
    loadAuthors();
    if (isEditing) {
      loadPost();
    }
  }, [isAuthenticated, isEditing]);

  const loadAuthors = async () => {
    try {
      const data = await authorsApi.getAll();
      setAuthors(data);
      // Si no estamos editando y hay autores, seleccionar el primero
      if (!isEditing && data.length > 0 && formData.authorId === 0) {
        setFormData((prev) => ({ ...prev, authorId: data[0].id }));
      }
    } catch (err) {
      console.error('Error al cargar autores:', err);
    }
  };

  const loadPost = async () => {
    try {
      setIsFetching(true);
      const post = await postsApi.getById(Number(id));
      setFormData({
        title: post.title,
        category: post.category,
        content: post.content,
        authorId: post.authorId,
      });
    } catch (err) {
      toast.error('Error al cargar el post');
      navigate('/');
    } finally {
      setIsFetching(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'authorId' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.content.trim()) {
      toast.error('El título y contenido son obligatorios');
      return;
    }

    if (formData.authorId === 0) {
      toast.error('Debes seleccionar un autor');
      return;
    }

    setIsLoading(true);
    try {
      if (isEditing) {
        await postsApi.update(
          Number(id),
          {
            title: formData.title,
            category: formData.category,
            content: formData.content,
            publishDate: new Date().toISOString(),
          },
          token!
        );
        toast.success('Post actualizado correctamente');
      } else {
        await postsApi.create(
          {
            title: formData.title,
            category: formData.category,
            content: formData.content,
            publishDate: new Date().toISOString(),
            authorId: formData.authorId,
          },
          token!
        );
        toast.success('Post creado correctamente');
      }
      navigate('/');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al guardar');
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-primary-600 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Volver al inicio</span>
        </Link>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary-500 to-primary-700" />

          <div className="p-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
              {isEditing ? 'Editar Post' : 'Crear Nuevo Post'}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Título
                </label>
                <div className="relative">
                  <FileText
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Escribe un título atractivo..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Categoría
                </label>
                <div className="relative">
                  <Tag
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Author */}
              {!isEditing && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Autor
                  </label>
                  <div className="relative">
                    <User
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={20}
                    />
                    <select
                      name="authorId"
                      value={formData.authorId}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
                    >
                      <option value={0}>Selecciona un autor</option>
                      {authors.map((author) => (
                        <option key={author.id} value={author.id}>
                          {author.fullName}
                        </option>
                      ))}
                    </select>
                  </div>
                  {authors.length === 0 && (
                    <p className="mt-2 text-sm text-yellow-600">
                      No hay autores disponibles.{' '}
                      {user?.role === 'Admin' && (
                        <Link to="/authors" className="underline">
                          Crear un autor
                        </Link>
                      )}
                    </p>
                  )}
                </div>
              )}

              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contenido
                </label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  placeholder="Escribe el contenido de tu post..."
                  rows={12}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end space-x-4 pt-4">
                <Link
                  to="/"
                  className="px-6 py-3 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </Link>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-medium rounded-lg hover:from-primary-700 hover:to-primary-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={20} />
                      Guardando...
                    </>
                  ) : isEditing ? (
                    'Actualizar Post'
                  ) : (
                    'Publicar Post'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

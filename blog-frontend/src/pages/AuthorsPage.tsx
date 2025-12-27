import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { authorsApi, postsApi } from '../api';
import type { Author, Post } from '../types';
import { Button } from '../components/Button';
import { Modal, ConfirmModal } from '../components/Modal';
import { TableSkeleton } from '../components/Skeleton';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Edit3,
  User,
  Mail,
  Phone,
  Globe,
  FileText,
  Search,
  Eye,
  Calendar,
  Users,
  BookOpen,
} from 'lucide-react';

export function AuthorsPage() {
  const navigate = useNavigate();
  const { user, token, isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const [authors, setAuthors] = useState<Author[]>([]);
  const [filteredAuthors, setFilteredAuthors] = useState<Author[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedAuthor, setSelectedAuthor] = useState<Author | null>(null);
  const [authorPosts, setAuthorPosts] = useState<Post[]>([]);
  
  // Form states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    bio: '',
    website: '',
  });

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'Admin') {
      showToast('error', 'No tienes permisos para acceder a esta página');
      navigate('/');
      return;
    }
    loadAuthors();
  }, [isAuthenticated, user]);

  useEffect(() => {
    const filtered = authors.filter(
      (author) =>
        author.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        author.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredAuthors(filtered);
  }, [authors, searchTerm]);

  const loadAuthors = async () => {
    try {
      setIsLoading(true);
      const data = await authorsApi.getAll();
      setAuthors(data);
      setFilteredAuthors(data);
    } catch (err) {
      showToast('error', 'Error al cargar los autores');
    } finally {
      setIsLoading(false);
    }
  };

  const loadAuthorPosts = async (authorId: number) => {
    try {
      const posts = await postsApi.getByAuthor(authorId);
      setAuthorPosts(posts);
    } catch {
      setAuthorPosts([]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      bio: '',
      website: '',
    });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.email) {
      showToast('error', 'Nombre, apellido y email son obligatorios');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      showToast('error', 'El email no tiene un formato válido');
      return;
    }

    setIsSubmitting(true);
    try {
      await authorsApi.create(formData, token!);
      showToast('success', 'Autor creado correctamente');
      setShowCreateModal(false);
      resetForm();
      loadAuthors();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Error al crear autor');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedAuthor) return;

    if (!formData.firstName || !formData.lastName || !formData.email) {
      showToast('error', 'Nombre, apellido y email son obligatorios');
      return;
    }

    setIsSubmitting(true);
    try {
      await authorsApi.update(selectedAuthor.id, formData, token!);
      showToast('success', 'Autor actualizado correctamente');
      setShowEditModal(false);
      resetForm();
      setSelectedAuthor(null);
      loadAuthors();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Error al actualizar autor');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedAuthor) return;

    setIsSubmitting(true);
    try {
      await authorsApi.delete(selectedAuthor.id, token!);
      showToast('success', 'Autor eliminado correctamente');
      setShowDeleteModal(false);
      setSelectedAuthor(null);
      loadAuthors();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Error al eliminar autor');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openEditModal = (author: Author) => {
    setSelectedAuthor(author);
    setFormData({
      firstName: author.firstName,
      lastName: author.lastName,
      email: author.email,
      phone: author.phone || '',
      bio: '',
      website: '',
    });
    setShowEditModal(true);
  };

  const openDeleteModal = (author: Author) => {
    setSelectedAuthor(author);
    setShowDeleteModal(true);
  };

  const openDetailModal = async (author: Author) => {
    setSelectedAuthor(author);
    await loadAuthorPosts(author.id);
    setShowDetailModal(true);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-2 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Volver al inicio</span>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Gestión de Autores
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">
              Administra los autores del blog ({authors.length} total)
            </p>
          </div>
          <Button
            onClick={() => setShowCreateModal(true)}
            leftIcon={<Plus className="w-5 h-5" />}
          >
            Nuevo Autor
          </Button>
        </div>

        {/* Search & Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por nombre o email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-gray-900 dark:text-white placeholder-gray-400"
              />
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{authors.length}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Autores</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {authors.reduce((sum, a) => sum + a.postCount, 0)}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Posts totales</p>
              </div>
            </div>
          </div>
        </div>

        {/* Authors Table */}
        {isLoading ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <TableSkeleton rows={5} cols={5} />
          </div>
        ) : filteredAuthors.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-12 text-center">
            <User className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-600 dark:text-gray-300 mb-2">
              {searchTerm ? 'No se encontraron autores' : 'No hay autores registrados'}
            </h3>
            <p className="text-gray-400 dark:text-gray-500 mb-6">
              {searchTerm ? 'Intenta con otros términos' : 'Crea el primer autor para publicar posts'}
            </p>
            {!searchTerm && (
              <Button onClick={() => setShowCreateModal(true)} leftIcon={<Plus className="w-5 h-5" />}>
                Crear Primer Autor
              </Button>
            )}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Autor</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Contacto</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Posts</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Fecha Registro</th>
                    <th className="text-right px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredAuthors.map((author) => (
                    <tr key={author.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium text-sm">
                            {author.firstName[0]}{author.lastName[0]}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{author.fullName}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">ID: {author.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                            <Mail className="w-4 h-4 text-gray-400" />
                            <span>{author.email}</span>
                          </div>
                          {author.phone && (
                            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                              <Phone className="w-4 h-4 text-gray-400" />
                              <span>{author.phone}</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-sm font-medium ${
                          author.postCount > 0
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                        }`}>
                          <FileText className="w-3.5 h-3.5" />
                          {author.postCount}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(author.createdAt)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => openDetailModal(author)} className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors" title="Ver detalles">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button onClick={() => openEditModal(author)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" title="Editar">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button onClick={() => openDeleteModal(author)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Eliminar">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Create Modal */}
        <Modal isOpen={showCreateModal} onClose={() => { setShowCreateModal(false); resetForm(); }} title="Crear Nuevo Autor" size="lg">
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nombre <span className="text-red-500">*</span></label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Juan" className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Apellido <span className="text-red-500">*</span></label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Pérez" className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email <span className="text-red-500">*</span></label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="juan@email.com" className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Teléfono</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+51 999 999 999" className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Sitio Web</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="url" name="website" value={formData.website} onChange={handleChange} placeholder="https://mi-sitio.com" className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Biografía</label>
              <textarea name="bio" value={formData.bio} onChange={handleChange} placeholder="Escribe una breve biografía del autor..." rows={3} className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none" />
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button type="button" variant="secondary" onClick={() => { setShowCreateModal(false); resetForm(); }}>Cancelar</Button>
              <Button type="submit" isLoading={isSubmitting}>Crear Autor</Button>
            </div>
          </form>
        </Modal>

        {/* Edit Modal */}
        <Modal isOpen={showEditModal} onClose={() => { setShowEditModal(false); resetForm(); setSelectedAuthor(null); }} title="Editar Autor" size="lg">
          <form onSubmit={handleEdit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nombre <span className="text-red-500">*</span></label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Apellido <span className="text-red-500">*</span></label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email <span className="text-red-500">*</span></label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Teléfono</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Sitio Web</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="url" name="website" value={formData.website} onChange={handleChange} className="w-full pl-10 pr-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Biografía</label>
              <textarea name="bio" value={formData.bio} onChange={handleChange} rows={3} className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none" />
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button type="button" variant="secondary" onClick={() => { setShowEditModal(false); resetForm(); setSelectedAuthor(null); }}>Cancelar</Button>
              <Button type="submit" isLoading={isSubmitting}>Guardar Cambios</Button>
            </div>
          </form>
        </Modal>

        {/* Delete Modal */}
        <ConfirmModal
          isOpen={showDeleteModal}
          onClose={() => { setShowDeleteModal(false); setSelectedAuthor(null); }}
          onConfirm={handleDelete}
          title="Eliminar Autor"
          message={
            selectedAuthor?.postCount && selectedAuthor.postCount > 0
              ? `No puedes eliminar a ${selectedAuthor?.fullName} porque tiene ${selectedAuthor?.postCount} posts. Primero elimina sus posts.`
              : `¿Estás seguro de eliminar a ${selectedAuthor?.fullName}? Esta acción no se puede deshacer.`
          }
          confirmText={selectedAuthor?.postCount && selectedAuthor.postCount > 0 ? 'Entendido' : 'Eliminar'}
          type={selectedAuthor?.postCount && selectedAuthor.postCount > 0 ? 'warning' : 'danger'}
          isLoading={isSubmitting}
        />

        {/* Detail Modal */}
        <Modal isOpen={showDetailModal} onClose={() => { setShowDetailModal(false); setSelectedAuthor(null); setAuthorPosts([]); }} title="Detalles del Autor" size="lg">
          {selectedAuthor && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                  {selectedAuthor.firstName[0]}{selectedAuthor.lastName[0]}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{selectedAuthor.fullName}</h3>
                  <p className="text-gray-500 dark:text-gray-400">ID: {selectedAuthor.id}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-1"><Mail className="w-4 h-4" /><span>Email</span></div>
                  <p className="text-gray-900 dark:text-white font-medium">{selectedAuthor.email}</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-1"><Phone className="w-4 h-4" /><span>Teléfono</span></div>
                  <p className="text-gray-900 dark:text-white font-medium">{selectedAuthor.phone || 'No registrado'}</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-1"><FileText className="w-4 h-4" /><span>Posts</span></div>
                  <p className="text-gray-900 dark:text-white font-medium">{selectedAuthor.postCount}</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-1"><Calendar className="w-4 h-4" /><span>Registro</span></div>
                  <p className="text-gray-900 dark:text-white font-medium">{formatDate(selectedAuthor.createdAt)}</p>
                </div>
              </div>
              {authorPosts.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Posts ({authorPosts.length})</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {authorPosts.map((post) => (
                      <Link key={post.id} to={`/post/${post.id}`} onClick={() => setShowDetailModal(false)} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <div className="flex items-center gap-3">
                          <FileText className="w-4 h-4 text-primary-500" />
                          <span className="text-sm text-gray-900 dark:text-white">{post.title}</span>
                        </div>
                        <span className="text-xs text-gray-400">{post.category}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button variant="secondary" onClick={() => { setShowDetailModal(false); setSelectedAuthor(null); }}>Cerrar</Button>
                <Button variant="outline" leftIcon={<Edit3 className="w-4 h-4" />} onClick={() => { setShowDetailModal(false); openEditModal(selectedAuthor); }}>Editar</Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}

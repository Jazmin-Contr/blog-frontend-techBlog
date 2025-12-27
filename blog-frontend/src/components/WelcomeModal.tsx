import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { RoleBadge } from './RoleBadge';
import { X, Sparkles, Shield, Edit3, User } from 'lucide-react';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  isNewUser?: boolean;
}

export function WelcomeModal({ isOpen, onClose, isNewUser = false }: WelcomeModalProps) {
  const { user } = useAuth();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setIsVisible(true), 100);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  if (!isOpen || !user) return null;

  const getRoleInfo = (role: string) => {
    const info: Record<string, { 
      icon: typeof Shield; 
      title: string; 
      description: string;
      features: string[];
      color: string;
    }> = {
      Admin: {
        icon: Shield,
        title: '¡Eres Administrador!',
        description: 'Tienes acceso completo a todas las funcionalidades del sistema.',
        features: [
          'Crear, editar y eliminar cualquier post',
          'Gestionar autores',
          'Moderar comentarios',
          'Acceso al panel de administración',
        ],
        color: 'from-red-500 to-rose-600',
      },
      Editor: {
        icon: Edit3,
        title: '¡Eres Editor!',
        description: 'Puedes crear y compartir tu contenido con la comunidad.',
        features: [
          'Crear nuevos posts',
          'Editar tus propios posts',
          'Comentar en cualquier post',
          'Recibir notificaciones de comentarios',
        ],
        color: 'from-purple-500 to-indigo-600',
      },
      Reader: {
        icon: User,
        title: '¡Bienvenido Lector!',
        description: 'Disfruta de todo el contenido tech disponible.',
        features: [
          'Leer todos los posts',
          'Comentar en posts',
          'Dar likes a posts',
          'Guardar posts favoritos',
        ],
        color: 'from-blue-500 to-cyan-600',
      },
    };
    return info[role] || info.Reader;
  };

  const roleInfo = getRoleInfo(user.role);
  const Icon = roleInfo.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      
      {/* Modal */}
      <div 
        className={`relative w-full max-w-md bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}
      >
        {/* Header Gradient */}
        <div className={`h-32 bg-gradient-to-r ${roleInfo.color} relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
          
          {/* Sparkles animation */}
          <div className="absolute top-4 right-4">
            <Sparkles className="w-6 h-6 text-white/50 animate-pulse" />
          </div>
          <div className="absolute top-12 right-12">
            <Sparkles className="w-4 h-4 text-white/30 animate-pulse animation-delay-200" />
          </div>
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Icon */}
        <div className="flex justify-center -mt-10 relative z-10">
          <div className={`w-20 h-20 bg-gradient-to-br ${roleInfo.color} rounded-2xl flex items-center justify-center text-white shadow-xl border-4 border-white dark:border-gray-800`}>
            <Icon className="w-10 h-10" />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 pt-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {isNewUser ? '¡Cuenta creada!' : '¡Bienvenido de vuelta!'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-2">
            Hola, <span className="font-semibold">{user.firstName}</span>
          </p>
          
          {/* Role Badge */}
          <div className="flex justify-center mb-4">
            <RoleBadge role={user.role} size="lg" />
          </div>
          
          <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
            {roleInfo.title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            {roleInfo.description}
          </p>

          {/* Features */}
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 mb-6 text-left">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
              Lo que puedes hacer:
            </p>
            <ul className="space-y-2">
              {roleInfo.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${roleInfo.color}`} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Button */}
          <button
            onClick={onClose}
            className={`w-full py-3 px-4 bg-gradient-to-r ${roleInfo.color} text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5`}
          >
            ¡Comenzar a explorar!
          </button>
        </div>
      </div>
    </div>
  );
}

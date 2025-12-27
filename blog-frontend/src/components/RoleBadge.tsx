import { Shield, Edit3, User, Crown } from 'lucide-react';

interface RoleBadgeProps {
  role: string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export function RoleBadge({ role, size = 'md', showIcon = true }: RoleBadgeProps) {
  const getRoleConfig = (role: string) => {
    const configs: Record<string, { 
      label: string; 
      icon: typeof Shield; 
      bg: string; 
      text: string;
      border: string;
      gradient: string;
    }> = {
      Admin: {
        label: 'Administrador',
        icon: Crown,
        bg: 'bg-red-100 dark:bg-red-900/30',
        text: 'text-red-700 dark:text-red-400',
        border: 'border-red-200 dark:border-red-800',
        gradient: 'from-red-500 to-rose-600',
      },
      Editor: {
        label: 'Editor',
        icon: Edit3,
        bg: 'bg-purple-100 dark:bg-purple-900/30',
        text: 'text-purple-700 dark:text-purple-400',
        border: 'border-purple-200 dark:border-purple-800',
        gradient: 'from-purple-500 to-indigo-600',
      },
      Reader: {
        label: 'Lector',
        icon: User,
        bg: 'bg-blue-100 dark:bg-blue-900/30',
        text: 'text-blue-700 dark:text-blue-400',
        border: 'border-blue-200 dark:border-blue-800',
        gradient: 'from-blue-500 to-cyan-600',
      },
    };
    return configs[role] || configs.Reader;
  };

  const config = getRoleConfig(role);
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-3 py-1 text-sm gap-1.5',
    lg: 'px-4 py-2 text-base gap-2',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <span 
      className={`
        inline-flex items-center font-medium rounded-full border
        ${config.bg} ${config.text} ${config.border} ${sizeClasses[size]}
      `}
    >
      {showIcon && <Icon className={iconSizes[size]} />}
      <span>{config.label}</span>
    </span>
  );
}

// Componente para mostrar permisos del rol
interface RolePermissionsProps {
  role: string;
}

export function RolePermissions({ role }: RolePermissionsProps) {
  const permissions: Record<string, { allowed: string[]; notAllowed: string[] }> = {
    Reader: {
      allowed: ['Ver posts', 'Comentar posts', 'Dar likes'],
      notAllowed: ['Crear posts', 'Editar posts', 'Eliminar posts', 'Gestionar autores', 'Moderar comentarios'],
    },
    Editor: {
      allowed: ['Ver posts', 'Comentar posts', 'Dar likes', 'Crear posts', 'Editar mis posts'],
      notAllowed: ['Eliminar posts', 'Gestionar autores', 'Moderar comentarios'],
    },
    Admin: {
      allowed: ['Ver posts', 'Comentar posts', 'Dar likes', 'Crear posts', 'Editar todos los posts', 'Eliminar posts', 'Gestionar autores', 'Moderar comentarios'],
      notAllowed: [],
    },
  };

  const rolePerms = permissions[role] || permissions.Reader;

  return (
    <div className="space-y-4">
      {rolePerms.allowed.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Puedes hacer:</h4>
          <ul className="space-y-1">
            {rolePerms.allowed.map((perm) => (
              <li key={perm} className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                {perm}
              </li>
            ))}
          </ul>
        </div>
      )}
      {rolePerms.notAllowed.length > 0 && (
        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">No puedes hacer:</h4>
          <ul className="space-y-1">
            {rolePerms.notAllowed.map((perm) => (
              <li key={perm} className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                {perm}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

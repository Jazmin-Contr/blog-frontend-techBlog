# TechBlog Frontend 🚀

Frontend moderno y dinámico para el blog de tecnología, desarrollado con React + TypeScript + Tailwind CSS.

## ✨ Características

### 🎨 UI/UX Dinámico
- **Dark Mode**: Toggle de tema claro/oscuro con persistencia
- **Animaciones suaves**: Fade in, slide up, scale in, etc.
- **Skeleton Loaders**: Estados de carga elegantes
- **Toasts**: Sistema de notificaciones (success, error, warning, info)
- **Modales**: Componentes reutilizables para confirmaciones

### 👥 Sistema de Roles
El sistema tiene 3 roles con permisos diferenciados:

| Rol | Permisos |
|-----|----------|
| **Reader** | Ver posts, comentar, dar likes |
| **Editor** | Todo de Reader + Crear/editar posts propios |
| **Admin** | Todo + Eliminar posts + Gestionar autores + Moderar comentarios |

### 🔐 Autenticación
- Login y Registro con validación
- JWT Token almacenado en localStorage
- Modal de bienvenida mostrando rol y permisos
- Página de perfil con información del usuario

### 📱 Responsive
- Diseño adaptable a móviles, tablets y desktop
- Navbar con menú hamburguesa en móvil
- Grid de posts responsivo

## 🛠️ Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en desarrollo
npm run dev

# 3. Build para producción
npm run build
```

## 📁 Estructura del Proyecto

```
src/
├── api/
│   └── index.ts          # Cliente API con fetch
├── components/
│   ├── Button.tsx        # Botón con loading state
│   ├── Modal.tsx         # Modal + ConfirmModal
│   ├── Navbar.tsx        # Navegación principal
│   ├── PostCard.tsx      # Tarjeta de post
│   ├── RoleBadge.tsx     # Badge visual del rol
│   ├── Skeleton.tsx      # Loading skeletons
│   └── WelcomeModal.tsx  # Modal de bienvenida post-login
├── context/
│   ├── AuthContext.tsx   # Estado de autenticación
│   ├── ThemeContext.tsx  # Dark mode
│   └── ToastContext.tsx  # Notificaciones
├── pages/
│   ├── AuthorsPage.tsx   # CRUD de autores (Admin)
│   ├── CreatePostPage.tsx # Crear post (Editor/Admin)
│   ├── HomePage.tsx      # Página principal
│   ├── LoginPage.tsx     # Inicio de sesión
│   ├── PostDetailPage.tsx # Detalle de post
│   ├── ProfilePage.tsx   # Perfil de usuario
│   └── RegisterPage.tsx  # Registro
├── types/
│   └── index.ts          # Interfaces TypeScript
├── App.tsx               # Router principal
├── index.css             # Estilos globales + animaciones
└── main.tsx              # Entry point
```

## 🔗 Conexión con Backend

El frontend se conecta al backend ASP.NET Core en:
```
http://localhost:5099/api
```

Endpoints utilizados:
- `POST /api/Auth/register` - Registro
- `POST /api/Auth/login` - Login
- `GET /api/Posts` - Listar posts
- `POST /api/Posts` - Crear post (requiere JWT)
- `GET /api/Authors` - Listar autores
- etc.

## 🎯 Flujo de Autenticación

1. Usuario se registra/logea
2. Backend retorna JWT token + datos de usuario
3. Frontend guarda en localStorage
4. Muestra WelcomeModal con el rol y permisos
5. Token se envía en header `Authorization: Bearer <token>`
6. Navbar muestra opciones según el rol

## 🌙 Dark Mode

El tema se guarda en localStorage y respeta la preferencia del sistema operativo al inicio.

```tsx
// Uso del hook
const { isDark, toggleTheme } = useTheme();
```

## 📬 Sistema de Toasts

```tsx
const { showToast } = useToast();

showToast('success', '¡Operación exitosa!');
showToast('error', 'Algo salió mal');
showToast('warning', 'Ten cuidado');
showToast('info', 'Información importante');
```

## 👤 Equipo

- **Jazmin Contreras** - Frontend & Backend
- **Fabrizio** - Colaborador
- **Cristopher** - Colaborador

## 📝 Licencia

MIT

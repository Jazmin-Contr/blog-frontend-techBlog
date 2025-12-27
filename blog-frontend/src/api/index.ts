import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  Post,
  CreatePostRequest,
  UpdatePostRequest,
  Comment,
  CreateCommentRequest,
  Author,
  CreateAuthorRequest,
  UpdateAuthorRequest,
  User
} from '../types';

const API_URL = '/api';

// Helper para headers
const getHeaders = (token?: string | null): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// Helper para manejar errores
const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Error desconocido' }));
    throw new Error(error.message || `Error ${response.status}`);
  }
  return response.json();
};

// ============ AUTH API ============
export const authApi = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/Auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<AuthResponse>(response);
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/Auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<AuthResponse>(response);
  },

  getProfile: async (token: string) => {
    const response = await fetch(`${API_URL}/Auth/profile`, {
      headers: getHeaders(token),
    });
    return handleResponse(response);
  },
};

// ============ USERS API ============
export const usersApi = {
  getAll: async (token: string): Promise<User[]> => {
    const response = await fetch(`${API_URL}/Users`, {
      headers: getHeaders(token),
    });
    return handleResponse<User[]>(response);
  },

  getById: async (id: number, token: string): Promise<User> => {
    const response = await fetch(`${API_URL}/Users/${id}`, {
      headers: getHeaders(token),
    });
    return handleResponse<User>(response);
  },

  getAvailableForAuthor: async (token: string): Promise<User[]> => {
    // Usuarios que no tienen autor asignado
    const response = await fetch(`${API_URL}/Users/available`, {
      headers: getHeaders(token),
    });
    return handleResponse<User[]>(response);
  },
};

// ============ POSTS API ============
export const postsApi = {
  getAll: async (): Promise<Post[]> => {
    const response = await fetch(`${API_URL}/Posts`, {
      headers: getHeaders(),
    });
    return handleResponse<Post[]>(response);
  },

  getById: async (id: number): Promise<Post> => {
    const response = await fetch(`${API_URL}/Posts/${id}`, {
      headers: getHeaders(),
    });
    return handleResponse<Post>(response);
  },

  getByAuthor: async (authorId: number): Promise<Post[]> => {
    const response = await fetch(`${API_URL}/Posts/author/${authorId}`, {
      headers: getHeaders(),
    });
    return handleResponse<Post[]>(response);
  },

  getByCategory: async (category: string): Promise<Post[]> => {
    const response = await fetch(`${API_URL}/Posts/category/${category}`, {
      headers: getHeaders(),
    });
    return handleResponse<Post[]>(response);
  },

  create: async (data: CreatePostRequest, token: string): Promise<Post> => {
    const response = await fetch(`${API_URL}/Posts`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(data),
    });
    return handleResponse<Post>(response);
  },

  update: async (id: number, data: UpdatePostRequest, token: string): Promise<Post> => {
    const response = await fetch(`${API_URL}/Posts/${id}`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify(data),
    });
    return handleResponse<Post>(response);
  },

  delete: async (id: number, token: string): Promise<void> => {
    const response = await fetch(`${API_URL}/Posts/${id}`, {
      method: 'DELETE',
      headers: getHeaders(token),
    });
    if (!response.ok && response.status !== 204) {
      const error = await response.json().catch(() => ({ message: 'Error al eliminar' }));
      throw new Error(error.message);
    }
  },
};

// ============ COMMENTS API ============
export const commentsApi = {
  getByPost: async (postId: number): Promise<Comment[]> => {
    const response = await fetch(`${API_URL}/Comments/post/${postId}`, {
      headers: getHeaders(),
    });
    return handleResponse<Comment[]>(response);
  },

  getAll: async (token: string): Promise<Comment[]> => {
    const response = await fetch(`${API_URL}/Comments`, {
      headers: getHeaders(token),
    });
    return handleResponse<Comment[]>(response);
  },

  getPending: async (token: string): Promise<Comment[]> => {
    const response = await fetch(`${API_URL}/Comments/pending`, {
      headers: getHeaders(token),
    });
    return handleResponse<Comment[]>(response);
  },

  create: async (data: CreateCommentRequest): Promise<Comment> => {
    const response = await fetch(`${API_URL}/Comments`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse<Comment>(response);
  },

  delete: async (id: number, token: string): Promise<void> => {
    const response = await fetch(`${API_URL}/Comments/${id}`, {
      method: 'DELETE',
      headers: getHeaders(token),
    });
    if (!response.ok && response.status !== 204) {
      const error = await response.json().catch(() => ({ message: 'Error al eliminar' }));
      throw new Error(error.message);
    }
  },

  approve: async (id: number, token: string): Promise<Comment> => {
    const response = await fetch(`${API_URL}/Comments/${id}/approve`, {
      method: 'PATCH',
      headers: getHeaders(token),
    });
    return handleResponse<Comment>(response);
  },

  reject: async (id: number, token: string): Promise<Comment> => {
    const response = await fetch(`${API_URL}/Comments/${id}/reject`, {
      method: 'PATCH',
      headers: getHeaders(token),
    });
    return handleResponse<Comment>(response);
  },
};

// ============ AUTHORS API ============
export const authorsApi = {
  getAll: async (): Promise<Author[]> => {
    const response = await fetch(`${API_URL}/Authors`, {
      headers: getHeaders(),
    });
    return handleResponse<Author[]>(response);
  },

  getById: async (id: number): Promise<Author> => {
    const response = await fetch(`${API_URL}/Authors/${id}`, {
      headers: getHeaders(),
    });
    return handleResponse<Author>(response);
  },

  getByEmail: async (email: string): Promise<Author | null> => {
    const response = await fetch(`${API_URL}/Authors/email/${encodeURIComponent(email)}`, {
      headers: getHeaders(),
    });
    if (response.status === 404) return null;
    return handleResponse<Author>(response);
  },

  create: async (data: CreateAuthorRequest, token: string): Promise<Author> => {
    const response = await fetch(`${API_URL}/Authors`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(data),
    });
    return handleResponse<Author>(response);
  },

  update: async (id: number, data: UpdateAuthorRequest, token: string): Promise<Author> => {
    const response = await fetch(`${API_URL}/Authors/${id}`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify(data),
    });
    return handleResponse<Author>(response);
  },

  delete: async (id: number, token: string): Promise<void> => {
    const response = await fetch(`${API_URL}/Authors/${id}`, {
      method: 'DELETE',
      headers: getHeaders(token),
    });
    if (!response.ok && response.status !== 204) {
      const error = await response.json().catch(() => ({ message: 'Error al eliminar' }));
      throw new Error(error.message);
    }
  },
};

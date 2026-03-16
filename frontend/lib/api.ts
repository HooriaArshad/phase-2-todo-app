import axios from 'axios';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Instead of redirecting directly (which causes JSON parsing issues),
      // we'll clear auth data and let the app handle the redirect
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      // Only redirect if we're in a browser context and not during server-side rendering
      if (typeof window !== 'undefined') {
        // Check if the original request was expecting JSON
        const contentType = error.response?.headers?.['content-type'];
        if (!contentType || contentType.includes('application/json')) {
          // This is an API call, redirect to login
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

// Task API functions
export const taskAPI = {
  // Get all tasks
  getTasks: (statusFilter?: string, sort?: string) => {
    const params: any = {};
    if (statusFilter) params.status_filter = statusFilter;
    if (sort) params.sort = sort;

    return apiClient.get('/api/tasks', { params });
  },

  // Create a new task
  createTask: (taskData: any) => {
    return apiClient.post('/api/tasks', taskData);
  },

  // Update a task
  updateTask: (id: number, taskData: any) => {
    return apiClient.put(`/api/tasks/${id}`, taskData);
  },

  // Get a specific task
  getTask: (id: number) => {
    return apiClient.get(`/api/tasks/${id}`);
  },

  // Delete a task
  deleteTask: (id: number) => {
    return apiClient.delete(`/api/tasks/${id}`);
  },

  // Update task completion status
  updateTaskCompletion: (id: number, completed: boolean) => {
    return apiClient.patch(`/api/tasks/${id}/complete`, { completed });
  }
};

export default apiClient;
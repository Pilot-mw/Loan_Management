import axios from 'axios';
import { getMockResponse } from './mockData';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
const DEV_MODE = process.env.NEXT_PUBLIC_DEV_MODE === 'true';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

// In DEV_MODE, use a custom mock adapter to short-circuit all HTTP requests
if (DEV_MODE) {
  api.defaults.adapter = async (config) => {
    const mock = getMockResponse(config.url || '', config.params) || { data: { data: [], total: 0, success: true } };
    return { data: mock.data, status: 200, statusText: 'OK', headers: {}, config };
  };
}

api.interceptors.request.use((config) => {
  if (DEV_MODE) return config;
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (DEV_MODE) return Promise.reject(error);
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const { data } = await axios.post(`${API_URL}/auth/refresh`, { refreshToken });
          localStorage.setItem('accessToken', data.accessToken);
          localStorage.setItem('refreshToken', data.refreshToken);
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
          return api(originalRequest);
        }
      } catch {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: (email: string, password: string) => api.post('/auth/login', { email, password }),
  refresh: (refreshToken: string) => api.post('/auth/refresh', { refreshToken }),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
  forgotPassword: (email: string) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token: string, password: string) => api.post('/auth/reset-password', { token, password }),
  changePassword: (currentPassword: string, newPassword: string) => api.post('/auth/change-password', { currentPassword, newPassword }),
};

export const userApi = {
  getAll: (params?: any) => api.get('/users', { params }),
  getById: (id: string) => api.get(`/users/${id}`),
  create: (data: any) => api.post('/users', data),
  update: (id: string, data: any) => api.put(`/users/${id}`, data),
  delete: (id: string) => api.delete(`/users/${id}`),
};

export const customerApi = {
  getAll: (params?: any) => api.get('/customers', { params }),
  getById: (id: string) => api.get(`/customers/${id}`),
  create: (data: any) => api.post('/customers', data),
  update: (id: string, data: any) => api.put(`/customers/${id}`, data),
  addAddress: (id: string, data: any) => api.post(`/customers/${id}/addresses`, data),
  addGuarantor: (id: string, data: any) => api.post(`/customers/${id}/guarantors`, data),
  verifyKyc: (id: string) => api.put(`/customers/${id}/verify-kyc`),
};

export const loanApi = {
  getProducts: () => api.get('/loans/products'),
  createProduct: (data: any) => api.post('/loans/products', data),
  apply: (data: any) => api.post('/loans/apply', data),
  getApplications: (params?: any) => api.get('/loans/applications', { params }),
  getApplicationById: (id: string) => api.get(`/loans/applications/${id}`),
  reviewApplication: (id: string, data: any) => api.put(`/loans/applications/${id}/review`, data),
  approveApplication: (id: string) => api.post(`/loans/applications/${id}/approve`),
  getAll: (params?: any) => api.get('/loans', { params }),
  getById: (id: string) => api.get(`/loans/${id}`),
  getSchedule: (id: string) => api.get(`/loans/${id}/schedule`),
};

export const paymentApi = {
  create: (data: any) => api.post('/payments', data),
  getAll: (params?: any) => api.get('/payments', { params }),
  getById: (id: string) => api.get(`/payments/${id}`),
  getSummary: () => api.get('/payments/summary'),
};

export const reportApi = {
  dashboard: () => api.get('/reports/dashboard'),
  portfolio: () => api.get('/reports/portfolio'),
  collections: () => api.get('/reports/collections'),
  branchPerformance: () => api.get('/reports/branch-performance'),
  customerGrowth: () => api.get('/reports/customer-growth'),
  monthlyDisbursement: () => api.get('/reports/monthly-disbursement'),
};

export const collectionApi = {
  getOverdue: (params?: any) => api.get('/collections/overdue', { params }),
  assign: (data: any) => api.post('/collections/assign', data),
  record: (data: any) => api.post('/collections/record', data),
  getAll: () => api.get('/collections'),
};

export const notificationApi = {
  getAll: () => api.get('/notifications'),
  markRead: (id: string) => api.put(`/notifications/${id}/read`),
  markAllRead: () => api.put('/notifications/read-all'),
  getUnreadCount: () => api.get('/notifications/unread-count'),
};

export const branchApi = {
  getAll: () => api.get('/branches'),
  getById: (id: string) => api.get(`/branches/${id}`),
  create: (data: any) => api.post('/branches', data),
  update: (id: string, data: any) => api.put(`/branches/${id}`, data),
  delete: (id: string) => api.delete(`/branches/${id}`),
};

export const auditApi = {
  getAll: (params?: any) => api.get('/audit', { params }),
  getStats: () => api.get('/audit/stats'),
};

export default api;

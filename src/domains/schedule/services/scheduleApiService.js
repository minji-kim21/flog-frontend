import axios from 'axios';
import baseURL from "../../../commons/util/apiBaseURL";

const apiClient = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    } else {
      return Promise.reject(new Error('No JWT token found. Please log in.'));
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => response,
    (error) => {
    console.error('API call failed:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const categoryService = {
  getCategories: () => apiClient.get('/api/schedule/category'),
  getCategory: (id) => apiClient.get(`/api/schedule/category/${id}`),
  createCategory: (categoryData) => apiClient.post('/api/schedule/category', categoryData),
  updateCategory: (id, categoryData) => apiClient.put(`/api/schedule/category/${id}`, categoryData),
  deleteCategory: (id) => apiClient.delete(`/api/schedule/category/${id}`),
};

export const scheduleService = {
  getSchedules: async () => {
    try {
      return await apiClient.get('/api/schedule');
    } catch (error) {
      console.error('Error fetching schedules:', error.response?.data || error.message);
      throw error;
    }
  },
  getSchedule: async (id) => {
    try {
      return await apiClient.get(`/api/schedule/${id}`);
    } catch (error) {
      console.error(`Error fetching schedule with id ${id}:`, error.response?.data || error.message);
      throw error;
    }
  },
  createSchedule: (scheduleData) => apiClient.post('/api/schedule', scheduleData),
  updateSchedule: (id, scheduleData) => apiClient.put(`/api/schedule/${id}`, scheduleData),
  deleteSchedule: (id) => apiClient.delete(`/api/schedule/${id}`),
};

export const diaryService = {
  getDiaries: () => apiClient.get('/api/diary'),
  getDiary: (id) => apiClient.get(`/api/diary/${id}`),
  createDiary: (diaryData) => apiClient.post('/api/diary', diaryData),
  updateDiary: (id, diaryData) => apiClient.put(`/api/diary/${id}`, diaryData),
  deleteDiary: (id) => apiClient.delete(`/api/diary/${id}`),
};

export const todoService = {
  getTodos: () => apiClient.get('/api/todo'),
  getTodo: (id) => apiClient.get(`/api/todo/${id}`),
  createTodo: (todoData) => apiClient.post('/api/todo', todoData),
  updateTodo: (id, todoData) => apiClient.put(`/api/todo/${id}`, todoData),
  deleteTodo: (id) => apiClient.delete(`/api/todo/${id}`),
  toggleTodoStatus: (id) => apiClient.patch(`/api/todo/${id}/toggle`),
  getTodosByStatus: (status) => apiClient.get(`/api/todo/status/${status}`),
};

export default apiClient;

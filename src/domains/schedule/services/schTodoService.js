import { todoService } from './scheduleApiService.js';

export const schTodoService = {
  async getTodos() {
    try {
      const response = await todoService.getTodos();
      if (!response.success) throw new Error(response.error);
      return response.data;
    } catch (error) {
      console.error('Failed to load todos:', error);
      throw error;
    }
  },

  async getTodo(id) {
    try {
      const response = await todoService.getTodo(id);
      if (!response.success) throw new Error(response.error);
      return response.data;
    } catch (error) {
      console.error(`Failed to load todo ${id}:`, error);
      throw error;
    }
  },

  async createTodo(todoData) {

      const response = await todoService.createTodo(todoData);
      return response.data;
    
  },

  async updateTodo(id, todoData) {
    try {
      const response = await todoService.updateTodo(id, todoData);
      if (!response.success) throw new Error(response.error);
      return response.data;
    } catch (error) {
      console.error(`Failed to update todo ${id}:`, error);
      throw error;
    }
  },

  async deleteTodo(id) {
    try {
      const response = await todoService.deleteTodo(id);
      if (!response.success) throw new Error(response.error);
      return true;
    } catch (error) {
      console.error(`Failed to delete todo ${id}:`, error);
      throw error;
    }
  },

  async toggleTodoStatus(id) {
    try {
      const response = await todoService.toggleTodoStatus(id);
      if (!response.success) throw new Error(response.error);
      return response.data;
    } catch (error) {
      console.error(`Failed to toggle todo ${id} status:`, error);
      throw error;
    }
  },

  async getTodosByStatus(status) {
    try {
      const response = await todoService.getTodosByStatus(status);
      if (!response.success) throw new Error(response.error);
      return response.data;
    } catch (error) {
      console.error(`Failed to load todos with status ${status}:`, error);
      throw error;
    }
  }
};
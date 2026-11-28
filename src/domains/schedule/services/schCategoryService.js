import { categoryService } from './scheduleApiService.js';

export const schCategoryService = {
  async getCategories() {
    return await categoryService.getCategories();
  },

  async getCategory(id) {
    return await categoryService.getCategory(id);
  },

  async createCategory(categoryData) {
    return await categoryService.createCategory(categoryData);
     
  },

  async updateCategory(id, categoryData) {
    return await categoryService.updateCategory(id, categoryData);
   
  },

  async deleteCategory(id) {
     return await categoryService.deleteCategory(id);
}};

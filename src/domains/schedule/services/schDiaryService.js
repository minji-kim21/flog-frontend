import { diaryService } from './scheduleApiService.js';

export const schDiaryService = {
  async getDiaries() {
    try {
      const response = await diaryService.getDiaries();
      if (!response.success) throw new Error(response.error);
      return response.data;
    } catch (error) {
      console.error('Failed to load diaries:', error);
      throw error;
    }
  },

  async getDiary(id) {
    try {
      const response = await diaryService.getDiary(id);
      if (!response.success) throw new Error(response.error);
      return response.data;
    } catch (error) {
      console.error(`Failed to load diary ${id}:`, error);
      throw error;
    }
  },

  async createDiary(diaryData) {
    // try {
      const response = await diaryService.createDiary(diaryData);
      // if (!response.success) throw new Error(response.error);
      return response.data;
    // } catch (error) {
    //   throw error;
    // }
  },

  async updateDiary(id, diaryData) {
    try {
      const response = await diaryService.updateDiary(id, diaryData);
      if (!response.success) throw new Error(response.error);
      return response.data;
    } catch (error) {
      console.error(`Failed to update diary ${id}:`, error);
      throw error;
    }
  },

  async deleteDiary(id) {
    try {
      const response = await diaryService.deleteDiary(id);
      if (!response.success) throw new Error(response.error);
      return true;
    } catch (error) {
      console.error(`Failed to delete diary ${id}:`, error);
      throw error;
    }
  }
};

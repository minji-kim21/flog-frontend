// schScheduleService.js
import axios from 'axios';
import { scheduleService } from './scheduleApiService.js';

export const schScheduleService = {
  async getSchedules(params) {
    // ❗ 인터셉터가 data만 반환하므로 그대로 리턴
    return await scheduleService.getSchedules(params);
  },
  async getSchedule(id) {
    return await scheduleService.getSchedule(id);
  },
  async createSchedule(payload) {
    return await scheduleService.createSchedule(payload);
  },
  async updateSchedule(id, payload) {
    return await scheduleService.updateSchedule(id, payload);
  },
  async deleteSchedule(id) {
    await scheduleService.deleteSchedule(id);
    return true;
  },
};
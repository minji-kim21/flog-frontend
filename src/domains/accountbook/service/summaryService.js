
import apiClient from "../../../commons/config/apiClient";

export const getMonthlySummary = async (month) => {
  try {
    const response = await apiClient.get(`/accountbook/summary/daily?month=${month}`);
    return response || [];
  } catch (error) {
    console.error("Error fetching monthly summary:", error);
    return [];
  }
};

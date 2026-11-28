import dayjs from 'dayjs';
import apiClient from '../../../../commons/config/apiClient'; // Added this import

// const BUDGET_GOALS_KEY = 'monthlyBudgetGoals'; // No longer needed for server storage

/**
 * 서버에 특정 월의 목표 저축 예산을 저장합니다.
 * @param {number} amount - 저장할 목표 금액
 * @param {Date} date - 목표를 설정할 월의 Date 객체
 */
export const saveBudgetGoalForMonth = async (amount, date) => { // Make it async
  try {
    const month = dayjs(date).format('YYYY-MM'); // Rename yearMonth to month
    const response = await apiClient.post('/accountbook/budget', { month, amount }); // Send 'month'
    console.log('목표 저축 예산 서버 저장 성공:', response.data);
  } catch (error) {
    console.error('서버에 예산 목표 저장 중 오류 발생', error);
    throw error; // Re-throw to allow component to handle
  }
};

/**
 * 서버에서 특정 월의 목표 저축 예산을 불러옵니다.
 * @param {Date} date - 목표를 불러올 월의 Date 객체
 * @returns {number} - 저장된 목표 금액. 없으면 0을 반환합니다.
 */
export const getBudgetGoalForMonth = async (date) => { // Make it async
  try {
    const yearMonth = dayjs(date).format('YYYY-MM'); // Use yearMonth for consistency with backend DTO
    const response = await apiClient.get(`/accountbook/budget/${yearMonth}`);

    console.log("Full response object:", response); // Add this
    console.log("Response data:", response.data); // Add this
    console.log("Full response object (after interceptor):", response); // This is now the DTO
    console.log("Response data (should be undefined):", response.data); // This will be undefined
    console.log("Raw response.amount:", response.amount); // Check this
    console.log("Type of response.amount:", typeof response.amount); // Check this

    // Safely access amount, check if response exists and has amount
    const amount = response && typeof response.amount === 'number' ? response.amount : 0; // Change response.data to response
    return amount;
  } catch (error) {
    console.error('서버에서 예산 목표 로드 중 오류 발생', error);
    return 0;
  }
};

// No longer needed:
// const getBudgetGoalsObject = () => { ... };

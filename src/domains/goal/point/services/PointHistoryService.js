import axios from 'axios';
import {
  PointHistoryResponseDto,
  PointHistoryListResponseDto,
  PointBalanceResponseDto,
  PointHistoryRequestDto,
  MonthlyPointStatsDto
} from '../dto/PointHistoryDto.js';

/**
 * 포인트 히스토리 서비스
 */
class PointHistoryService {
  constructor() {
    this.baseURL = '/api/point';
  }

  /**
   * 포인트 히스토리 목록 조회
   * @param {Object} params - 조회 파라미터
   * @returns {Promise<PointHistoryListResponseDto>}
   */
  async getPointHistory(params = {}) {
    try {
      const requestDto = new PointHistoryRequestDto(params);
      const queryString = requestDto.toQueryParams();
      
      const response = await axios.get(`${this.baseURL}/history?${queryString}`);
      return new PointHistoryListResponseDto(response.data);
    } catch (error) {
      console.error('포인트 히스토리 조회 실패:', error);
      throw error;
    }
  }

  /**
   * 현재 포인트 잔액 조회
   * @returns {Promise<PointBalanceResponseDto>}
   */
  async getCurrentBalance() {
    try {
      const response = await axios.get(`${this.baseURL}/balance`);
      return new PointBalanceResponseDto(response.data);
    } catch (error) {
      console.error('포인트 잔액 조회 실패:', error);
      throw error;
    }
  }

  /**
   * 월간 포인트 통계 조회
   * @returns {Promise<MonthlyPointStatsDto>}
   */
  async getMonthlyStats() {
    try {
      const response = await axios.get(`${this.baseURL}/stats/monthly`);
      return new MonthlyPointStatsDto(response.data);
    } catch (error) {
      console.error('월간 통계 조회 실패:', error);
      throw error;
    }
  }

  /**
   * 포인트 충전
   * @param {Object} chargeData - 충전 정보
   * @returns {Promise<PointHistoryResponseDto>}
   */
  async chargePoints(chargeData) {
    try {
      const response = await axios.post(`${this.baseURL}/charge`, chargeData);
      return new PointHistoryResponseDto(response.data);
    } catch (error) {
      console.error('포인트 충전 실패:', error);
      throw error;
    }
  }

  /**
   * 특정 거래 내역 상세 조회
   * @param {number} logId - 거래 내역 ID
   * @returns {Promise<PointHistoryResponseDto>}
   */
  async getPointHistoryDetail(logId) {
    try {
      const response = await axios.get(`${this.baseURL}/history/${logId}`);
      return new PointHistoryResponseDto(response.data);
    } catch (error) {
      console.error('거래 내역 상세 조회 실패:', error);
      throw error;
    }
  }
}

// 싱글톤 인스턴스 생성
const pointHistoryService = new PointHistoryService();
export default pointHistoryService;

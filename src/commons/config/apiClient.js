import axios from 'axios';
import baseURL from '../util/apiBaseURL';

const apiClient = axios.create({
  // 백엔드 서버 URL
  baseURL: `${baseURL}/api`,
  timeout: 30000, // 30초 타임아웃
  withCredentials: true, // 쿠키를 포함한 요청을 보낼 때 필요
});

// 요청 인터셉터: 모든 요청에 JWT 토큰을 자동으로 추가합니다.
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터: 백엔드 응답에서 'result' 필드를 추출하고 에러를 처리합니다.
apiClient.interceptors.response.use(
  (response) => {
    // 성공적인 응답에서 'result' 키가 있다면 해당 값을 바로 반환합니다.
    if (response.data && typeof response.data.result !== 'undefined') {
      return response.data.result;
    }
    // 'result' 키가 없는 성공 응답은 데이터 전체를 반환합니다.
    return response.data;
  },
  (error) => {
    console.error('API Error:', error);
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('accessToken'); // accessToken도 함께 제거
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;

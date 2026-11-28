// src/utils/apiBaseURL.js

// const isLocalhost = window.location.hostname === 'localhost';
// const baseURL = isLocalhost
//   ? 'http://localhost:8080'         // 컴퓨터 개발 시
//   : 'http://172.30.1.5:8080';       // 모바일 등 다른 기기에서 접속할 때

let baseURL = '';

if (process.env.NODE_ENV === 'production') {
  baseURL = 'https://flogapi.null-pointer-exception.com'; // 배포용
} else if (window.location.hostname === 'localhost') {
  baseURL = 'http://localhost:8080';
} else {
  const currentIP = window.location.hostname;
  baseURL = `http://${currentIP}:8080`;
}

export default baseURL;

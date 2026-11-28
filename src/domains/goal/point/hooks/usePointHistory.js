import { useState } from 'react';
import axios from 'axios';
import baseURL from '../../../../commons/util/apiBaseURL';

export default function usePointHistory() {
    
    // 포인트 히스토리 목록 조회
    const getPointHistory = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }

            const response = await axios.get(`${baseURL}/goal/point/logs`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                timeout: 10000,
            });

            // 응답 데이터 검증
            if (!response.data) {
                throw new Error("포인트 히스토리를 가져오는데 실패했습니다.");
            }

            const rawData = response.data.pointLogs || [];
            
            // 데이터 변환 (백엔드 → 프론트엔드 형식)
            const transformedData = rawData.map(item => {
                const isoDate = formatDate(item.createdAt); // 필터링용 ISO 형식
                const displayDate = formatDisplayDate(item.createdAt); // 표시용 한국어 형식
                
                return {
                    id: item.id,
                    type: item.type?.toLowerCase() || 'charge', // CHARGE → charge
                    amount: adjustAmount(item.type, item.amount), // 타입에 따라 음수/양수 조정
                    balance: item.balance,
                    date: isoDate, // 필터링용
                    displayDate: displayDate, // 화면 표시용
                    challengeTitle: item.challengeTitle,
                    category: item.category,
                    description: generateDescription(item.type, item.challengeTitle)
                };
            });

            return transformedData;
        } catch (error) {
            console.error("포인트 히스토리 조회 실패:", error);
            
            // 네트워크 오류 처리
            if (error.code === 'ECONNABORTED') {
                throw new Error("네트워크 연결이 불안정합니다. 잠시 후 다시 시도해주세요.");
            }
            
            // 인증 오류 처리
            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                throw new Error("로그인이 만료되었습니다. 다시 로그인해주세요.");
            }
            
            // 서버 오류 처리
            if (error.response?.status >= 500) {
                throw new Error("서버에 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해주세요.");
            }
            
            throw error;
        }
    };

    // 금액 조정 함수 (타입에 따라 음수/양수)
    const adjustAmount = (type, amount) => {
        if (!type || !amount) return amount;
        
        const normalizedType = type.toUpperCase();
        
        // 차감 타입들은 음수로 표시
        if (normalizedType === 'USE' || normalizedType === 'CANCEL') {
            return -Math.abs(amount); // 음수로 강제 변환
        }
        
        // 적립 타입들은 양수로 표시
        if (normalizedType === 'CHARGE' || normalizedType === 'REFUND') {
            return Math.abs(amount); // 양수로 강제 변환
        }
        
        return amount; // 기본값
    };

    // 날짜 포맷팅 함수 - 백엔드 한국어 형식을 JavaScript Date로 변환
    const formatDate = (dateString) => {
        if (!dateString) return '';
        
        try {
            // 백엔드 형식: "2025-08-19-오전 09:46" 또는 "2025-08-19-오후 02:01"
            const parts = dateString.split('-');
            if (parts.length !== 4) {
                // 표준 ISO 형식인 경우 그대로 처리
                return new Date(dateString).toISOString();
            }
            
            const [year, month, day, timeWithAmPm] = parts;
            const [amPm, time] = timeWithAmPm.split(' ');
            const [hour, minute] = time.split(':');
            
            let hour24 = parseInt(hour);
            
            // 오전/오후 처리
            if (amPm === '오후' && hour24 !== 12) {
                hour24 += 12;
            } else if (amPm === '오전' && hour24 === 12) {
                hour24 = 0;
            }
            
            // ISO 형식으로 변환 (YYYY-MM-DDTHH:mm:ss.sssZ)
            const isoString = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T${hour24.toString().padStart(2, '0')}:${minute}:00.000Z`;
            
            return isoString;
            
        } catch (e) {
            console.error('날짜 변환 오류:', e, dateString);
            return dateString;
        }
    };

    // 화면 표시용 날짜 포맷팅 함수
    const formatDisplayDate = (dateString) => {
        if (!dateString) return '';
        
        try {
            // 백엔드 형식: "2025-08-19-오전 09:46" 또는 "2025-08-19-오후 02:01"
            const parts = dateString.split('-');
            if (parts.length !== 4) {
                // 표준 ISO 형식인 경우 Date 객체로 변환 후 한국어 형식으로
                return new Date(dateString).toLocaleString('ko-KR', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit'
                });
            }
            
            const [year, month, day, timeWithAmPm] = parts;
            const [amPm, time] = timeWithAmPm.split(' ');
            
            // "2025.08.19 오전 09:46" 형식으로 반환
            return `${year}.${month.padStart(2, '0')}.${day.padStart(2, '0')} ${amPm} ${time}`;
            
        } catch (e) {
            console.error('표시용 날짜 변환 오류:', e, dateString);
            return dateString;
        }
    };

    // 거래 설명 생성 함수
    const generateDescription = (type, challengeTitle) => {
        if (!type) return '포인트 거래';
        
        switch (type.toUpperCase()) {
            case 'CHARGE':
                return '포인트 충전';
            case 'USE':
                return challengeTitle ? `${challengeTitle} 참여` : '챌린지 참여';
            case 'CANCEL':
                return challengeTitle ? `${challengeTitle} 참여 취소` : '결제 취소';
            case 'REFUND':
                return challengeTitle ? `${challengeTitle} 환급` : '챌린지 환급';
            default:
                return '포인트 거래';
        }
    };

    // 현재 포인트 잔액 조회
    const getCurrentBalance = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }

            const response = await axios.get(`${baseURL}/goal/point/balance`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                timeout: 10000,
            });

            if (!response.data) {
                throw new Error("포인트 잔액을 가져오는데 실패했습니다.");
            }

            return response.data; // { balance: 25000 }
        } catch (error) {
            console.error("포인트 잔액 조회 실패:", error);
            
            if (error.code === 'ECONNABORTED') {
                throw new Error("네트워크 연결이 불안정합니다. 잠시 후 다시 시도해주세요.");
            }
            
            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                throw new Error("로그인이 만료되었습니다. 다시 로그인해주세요.");
            }
            
            if (error.response?.status >= 500) {
                throw new Error("서버에 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해주세요.");
            }
            
            throw error;
        }
    };

    return {
        getPointHistory,
        getCurrentBalance
    };
}

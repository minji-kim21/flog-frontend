import axios from "axios";
import { useState, useEffect, useCallback } from 'react';
import baseURL from "../../../../commons/util/apiBaseURL";

export default function useChallengeRefund() {

    const API_BASE_URL = `${baseURL}/challenge-refund`;

    // 공통 헤더 생성 함수
    const getAuthHeaders = () => {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("로그인이 필요합니다.");
        }
        return {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        };
    };

    // 메인 화면 데이터 조회
    const getMainData = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/main`, getAuthHeaders());
            return response.data;
        } catch (error) {
            console.error('Error fetching main data:', error);
            throw error;
        }
    };

    // 챌린지 상세 정보 조회
    const getChallengeDetail = async (challengeId) => {
        try {
            const response = await axios.get(`${API_BASE_URL}/detail/${challengeId}`, getAuthHeaders());
            return response.data;
        } catch (error) {
            console.error('Error fetching challenge detail:', error);
            throw error;
        }
    };

    // 환급 신청 처리
    const processRefund = async (challengeId) => {
        try {
            const response = await axios.post(
                `${API_BASE_URL}/refund`,
                { challengeId },
                getAuthHeaders()
            );
            return response.data;
        } catch (error) {
            console.error('Error processing refund:', error);
            throw error;
        }
    };

    return { getMainData, getChallengeDetail, processRefund };
}

// ============= Custom Hooks =============

// 메인 데이터 관리 훅
export const useChallengeMain = () => {
    const [mainData, setMainData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const loadMainData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }

            const response = await axios.get(`${baseURL}/challenge-refund/main`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            
            setMainData(response.data);
        } catch (err) {
            setError('데이터를 불러오는데 실패했습니다.');
            console.error('Error loading main data:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadMainData();
    }, [loadMainData]);

    return {
        mainData,
        loading,
        error,
        refetch: loadMainData,
    };
};

// 챌린지 상세 관리 훅
export const useChallengeDetail = (challengeId) => {
    const [challengeDetail, setChallengeDetail] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const loadChallengeDetail = useCallback(async () => {
        if (!challengeId) return;

        try {
            setLoading(true);
            setError(null);
            
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }

            const response = await axios.get(`${baseURL}/challenge-refund/detail/${challengeId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            
            setChallengeDetail(response.data);
        } catch (err) {
            setError('챌린지 상세 정보를 불러오는데 실패했습니다.');
            console.error('Error loading challenge detail:', err);
        } finally {
            setLoading(false);
        }
    }, [challengeId]);

    useEffect(() => {
        loadChallengeDetail();
    }, [loadChallengeDetail]);

    return {
        challengeDetail,
        loading,
        error,
        refetch: loadChallengeDetail,
    };
};

// 환급 처리 훅
export const useRefundProcess = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleRefund = useCallback(async (challengeId) => {
        try {
            setLoading(true);
            setError(null);
            
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }

            const response = await axios.post(
                `${baseURL}/challenge-refund/refund`,
                { challengeId },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (response.data.success) {
                return { success: true, data: response.data };
            } else {
                setError(response.data.message || '환급 신청에 실패했습니다.');
                return { success: false, error: response.data.message };
            }
        } catch (err) {
            const errorMsg = err.response?.data?.message || '환급 신청 중 오류가 발생했습니다.';
            setError(errorMsg);
            console.error('Error processing refund:', err);
            return { success: false, error: errorMsg };
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        processRefund: handleRefund,
        loading,
        error,
        clearError: () => setError(null),
    };
};

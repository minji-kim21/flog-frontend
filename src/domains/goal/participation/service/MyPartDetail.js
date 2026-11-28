import axios from "axios";
import baseURL from "../../../../commons/util/apiBaseURL";
export default function useMyPartDetail() {

// MyParticipation.js 서비스에 추가할 함수들
    // 내 참여 챌린지 목록 조회
    const getMyParticipations = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }

            const response = await axios.get(`${baseURL}/goal/participation/my-challenges`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                timeout: 10000, // 10초 타임아웃
            });

            // 응답 데이터 검증
            if (!response.data || !response.data.success) {
                throw new Error(response.data?.message || "데이터를 가져오는데 실패했습니다.");
            }

            return response.data.data;
        } catch (error) {
            console.error("참여 챌린지 로딩 실패:", error);
            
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
// 참여 상세 정보 조회
const getParticipationDetail = async (participationId) => {
    try {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("로그인이 필요합니다.");
        }

        if (!participationId) {
            throw new Error("참여 정보가 없습니다.");
        }

        const response = await axios.get(
            `${baseURL}/goal/participation/${participationId}/detail`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                timeout: 10000,
            }
        );

        if (!response.data || !response.data.success) {
            throw new Error(response.data?.message || "상세 정보를 가져오는데 실패했습니다.");
        }

        return response.data.data;
    } catch (error) {
        console.error("참여 상세 정보 조회 실패:", error);

        if (error.code === 'ECONNABORTED') {
            throw new Error("네트워크 연결이 불안정합니다. 잠시 후 다시 시도해주세요.");
        }

        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            throw new Error("로그인이 만료되었습니다. 다시 로그인해주세요.");
        }

        if (error.response?.status === 403) {
            throw new Error("접근 권한이 없습니다.");
        }

        if (error.response?.status >= 500) {
            throw new Error("서버에 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해주세요.");
        }

        throw error;
    }
};

// 인증 히스토리 조회 (페이징 없음)
const getAuthHistory = async (participationId) => {
    try {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("로그인이 필요합니다.");
        }

        if (!participationId) {
            throw new Error("참여 정보가 없습니다.");
        }

        const response = await axios.get(
            `${baseURL}/goal/participation/${participationId}/auth-history`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                timeout: 10000,
            }
        );

        if (!response.data || !response.data.success) {
            throw new Error(response.data?.message || "인증 히스토리를 가져오는데 실패했습니다.");
        }

        return response.data.data;
    } catch (error) {
        console.error("인증 히스토리 조회 실패:", error);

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

// 인증 통계 조회
const getAuthStats = async (participationId) => {
    try {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("로그인이 필요합니다.");
        }

        if (!participationId) {
            throw new Error("참여 정보가 없습니다.");
        }

        const response = await axios.get(
            `${baseURL}/goal/participation/${participationId}/auth-stats`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                timeout: 10000,
            }
        );

        if (!response.data || !response.data.success) {
            throw new Error(response.data?.message || "인증 통계를 가져오는데 실패했습니다.");
        }

        return response.data.data;
    } catch (error) {
        console.error("인증 통계 조회 실패:", error);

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
    // 챌린지 인증하기
    const submitAuth = async (participationId, imgFile, content = "") => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }

            // 파라미터 검증
            if (!participationId) {
                throw new Error("참여 정보가 없습니다.");
            }

            if (!imgFile) {
                throw new Error("인증 사진을 선택해주세요.");
            }

            // 파일 크기 재검증 (10MB)
            if (imgFile.size > 10 * 1024 * 1024) {
                throw new Error("이미지 크기는 10MB 이하여야 합니다.");
            }

            // 파일 형식 재검증
            if (!imgFile.type.startsWith('image/')) {
                throw new Error("이미지 파일만 업로드 가능합니다.");
            }

            const formData = new FormData();
            formData.append("img", imgFile);
            formData.append("content", content.trim());

            const response = await axios.post(
                `${baseURL}/goal/participation/${participationId}/auth`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "multipart/form-data",
                    },
                    timeout: 16000, // 16초 타임아웃 (파일 업로드)
                    onUploadProgress: (progressEvent) => {
                        // 업로드 진행률 로깅 (필요시 콜백으로 전달 가능)
                        const percentCompleted = Math.round(
                            (progressEvent.loaded * 100) / progressEvent.total
                        );
                        console.log(`업로드 진행률: ${percentCompleted}%`);
                    },
                }
            );

            // 응답 데이터 검증
            if (!response.data) {
                throw new Error("서버 응답이 올바르지 않습니다.");
            }

            return response.data;
        } catch (error) {
            console.error("인증 제출 실패:", error);
            
            // 네트워크 오류 처리
            if (error.code === 'ECONNABORTED') {
                throw new Error("업로드 시간이 초과되었습니다. 이미지 크기를 줄이거나 네트워크 상태를 확인해주세요.");
            }
            
            // 인증 오류 처리
            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                throw new Error("로그인이 만료되었습니다. 다시 로그인해주세요.");
            }
            
            // 클라이언트 오류 (400번대)
            if (error.response?.status >= 400 && error.response?.status < 500) {
                const serverMessage = error.response.data?.message;
                if (serverMessage) {
                    throw new Error(serverMessage);
                }
            }
            
            // 서버 오류 (500번대)
            if (error.response?.status >= 500) {
                throw new Error("서버에 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해주세요.");
            }
            
            // 기타 오류
            throw new Error(error.message || "인증 중 알 수 없는 오류가 발생했습니다.");
        }
    };
    return {
        getMyParticipations,
        getParticipationDetail,  // 새로 추가
        getAuthHistory,          // 새로 추가 (페이징 없음)
        getAuthStats,           // 새로 추가
        submitAuth               // 새로 추가
    };
}
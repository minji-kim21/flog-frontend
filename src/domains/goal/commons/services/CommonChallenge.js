import axios from "axios";
import baseURL from "../../../../commons/util/apiBaseURL";

export default function useCommonChallenge() {

    const getChallengePopular = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {   
                throw new Error("로그인이 필요합니다.");
            }

            const response = await axios.get(`${baseURL}/goal/challenge/popular`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            return response.data.data;
        } catch (error) {
            console.error("인기 챌린지 로딩 실패:", error);
            throw error;
        }
    }

    const toggleChallengeLike = async (challengeId) => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {   
                throw new Error("로그인이 필요합니다.");
            }

            const response = await axios.post(`${baseURL}/goal/challenge/${challengeId}/heart`, {}, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            return response.data;
        } catch (error) {
            console.error("좋아요 처리 실패:", error);
            throw error;
        }
    }

    const getAuthCount = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }

            const response = await axios.get(`${baseURL}/goal/participation/auth-count`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            return response.data.data;
        } catch (error) {
            console.error("인증 카운트 로딩 실패:", error);
            throw error;
        }
    }

    return {
        getChallengePopular,
        toggleChallengeLike,
        getAuthCount
    };
}
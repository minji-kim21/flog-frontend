import axios from "axios";
import baseURL from "../../../../commons/util/apiBaseURL";

export default function useMyChallenge() {

    const getMyPageChallenges = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }

            const response = await axios.get(`${baseURL}/goal/challenge/my/page`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            return response.data.data;
        } catch (error) {
            console.error("내 챌린지 페이지 로딩 실패:", error);
            throw error;
        }
    }

    const getHostNotJoinedChallenges = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }

            const response = await axios.get(`${baseURL}/goal/challenge/host-not-joined`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            return response.data.data;
        } catch (error) {
            console.error("호스트 미참여 챌린지 로딩 실패:", error);
            throw error;
        }
    }

    const getMyChallengeStatusCounts = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }

            const response = await axios.get(`${baseURL}/goal/challenge/status`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            return response.data.data;
        }
        catch (error) {
            console.error("내 챌린지 상태 카운트 로딩 실패:", error);
            throw error;
        }
    }

    return {
        getMyPageChallenges,
        getHostNotJoinedChallenges,
        getMyChallengeStatusCounts,
    };
}

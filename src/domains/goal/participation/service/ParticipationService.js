import axios from 'axios';
import baseURL from '../../../../commons/util/apiBaseURL';

export default function useParticipationService() {

    // 챌린지 참여
    const joinChallenge = async (challengeId) => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }
            const response = await axios.post(`${baseURL}/goal/participation/join/${challengeId}`, null, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            return response.data;
        } catch (error) {
            console.error('챌린지 참여 실패:', error);
            throw error;
        }
    }

    return { joinChallenge };
};
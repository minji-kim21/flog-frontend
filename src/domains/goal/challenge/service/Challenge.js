import axios from "axios";
import baseURL from "../../../../commons/util/apiBaseURL";

export default function useChallenge() {

    const API_BASE_URL = 'http://localhost:8080/goal/challenge';


    const createChallenge = async (data) => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }

            const formData = new FormData();

            const jsonBlob = new Blob(
                [JSON.stringify({
                    title: data.title,
                    content: data.content,
                    startDate: data.startDate,
                    endDate: data.endDate,
                    category: data.category,
                    capacity: parseInt(data.capacity),
                    feePoint: parseInt(data.feePoint),
                    authMethod: data.authMethod,
                })],
                { type: 'application/json' }
            );

            formData.append("data", jsonBlob); // ❗ 반드시 key와 컨트롤러의 @RequestPart("data") 이름 일치



            // @ModelAttribute용으로 각 필드를 개별적으로 추가
            // formData.append('title', data.title || '');
            // formData.append('content', data.content || '');
            // formData.append('authMethod', data.authMethod || '');
            // formData.append('startDate', data.startDate || '');
            // formData.append('endDate', data.endDate || '');

            // formData.append('category', data.category || '');
            // formData.append('capacity', parseInt(data.capacity) || 10);
            // formData.append('feePoint', parseInt(data.feePoint) || 0);

            // 메인 이미지들
            if (data.mainImg) {
                formData.append('mainImg', data.mainImg);
            }
            if (data.successImg) {
                formData.append('successImg', data.successImg);
            }
            if (data.failImg) {
                formData.append('failImg', data.failImg);
            }


            const response = await axios.post(`${baseURL}/goal/challenge`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                },
            });
            return response.data;
        } catch (error) {
            console.error('Error creating challenge:', error);
            throw error;
        }
    };

    const getChallenges = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }
            const response = await axios.get(`${API_BASE_URL}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching challenges:', error);
            throw error;
        }
    };
    const getChallengeById = async (id) => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                throw new Error("로그인이 필요합니다.");
            }
            const response = await axios.get(`${baseURL}/goal/challenge/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching challenges:', error);
            throw error;
        }
    };

    const deleteChallenge = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.post(
                `${baseURL}/goal/challenge/${id}/delete`,
                null,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            return response.data;
        } catch (error) {
            console.error('Error deleting challenge:', error);
            throw error;
        }
    };

    const joinChallenge = async (id) => {
        const token = localStorage.getItem('token');
        const response = await axios.post(`${baseURL}/goal/challenge/${id}/join`, null, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    };

    const hostJoinChallenge = async (id) => {
        const token = localStorage.getItem('token');
        const response = await axios.post(`${baseURL}/goal/challenge/${id}/host-join`, null, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    };
    return { deleteChallenge, createChallenge, getChallenges, getChallengeById, joinChallenge, hostJoinChallenge };
}


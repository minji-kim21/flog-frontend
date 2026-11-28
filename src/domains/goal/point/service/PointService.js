import axios from "axios";
import baseURL from "../../../../commons/util/apiBaseURL";

export default function usePointService() {

    // 포인트 충전 
    const chargePoint = async (amount) => {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("로그인이 필요합니다.");
        }
        const response = await axios.post(`${baseURL}/goal/point/charge`, { amount }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    };

    // 보유중인 포인트
    const getCurrentPoint = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("로그인이 필요합니다.");
        }
        const response = await axios.get(`${baseURL}/goal/point/balance`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    };
    const usePoints = async ({ challengeId, amount }) => {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("로그인이 필요합니다.");
        }
        const response = await axios.post(`${baseURL}/goal/point/use`,
            { challengeId, amount }, // JSON body
            {
                headers: { Authorization: `Bearer ${token}` }
            }
        );
        return response.data;
    };

    const creditBack = async ({ challengeId, amount }) => {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("로그인이 필요합니다.");
        }
        const response = await axios.post(`${baseURL}/goal/point/creditBack`,
            { challengeId, amount },
            {
                headers: { Authorization: `Bearer ${token}` }
            }
        );
        return response.data;
    };

    const refundPoints = async ({ challengeId, amount }) => {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("로그인이 필요합니다.");
        }
        const response = await axios.post(`${baseURL}/goal/point/refund`,
            { challengeId, amount },
            {
                headers: { Authorization: `Bearer ${token}` }
            }
        );
        return response.data;
    };
    const getPointLogs = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("로그인이 필요합니다.");
        }
        const response = await axios.get(`${baseURL}/goal/point/logs`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    };

    return { chargePoint, getCurrentPoint, usePoints, creditBack, refundPoints, getPointLogs }
}
import axios from "axios"
import getAuthHeaders from "../utils/authHeader";
import { useCallback, useMemo } from "react";
import baseURL from '../../../commons/util/apiBaseURL';

export default function useExerciseService(){

    // const getExerciseLog  = useCallback(async(logDate) => {
    //     const token = localStorage.getItem("token");
    //     if(!token){
    //         throw new Error("로그인이 필요합니다.");
    //     }
    //     const response = await axios.get(`${baseURL}/api/exercise/exerciseLog`, {
    //         params: {
    //             logDate: logDate
    //         },
    //         headers: {
    //             Authorization: `Bearer ${token}`
    //         },
    //         withCredentials: true
    //     });
    //     return response.data.result;
    // }, []);

    const getExerciseLog = useCallback(async(logDate) => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/exerciseLog`, {
                ...config,
                params: {
                    logDate: logDate
                }
            });
            return response.data.result;
        } catch (error){
            console.error("운동 기록 조회 실패:", error);
            throw error;
        }
    })

    // 운동 기록 날짜 조회
    const getAllRecordedDates = useCallback(async () => {
        const token = localStorage.getItem("token");
        if(!token){
            throw new Error("로그인이 필요합니다.");
        }
        try{
            const response = await axios.get(`${baseURL}/api/exercise/recordedDate`, {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                withCredentials: true
            });
            return response.data.result;
        } catch (err){
            console.error("운동 기록 날짜 조회 실패:", err);
            throw err;
        } 
    }, []);

    const addExerciseLog = useCallback(async (exerciseData) => {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("로그인이 필요합니다.");
        }
        const response = await axios.post(`${baseURL}/api/exercise/inputExerciseLog`, exerciseData, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            withCredentials: true
        });
        return response.data;
    }, []);

    const myInfo = useCallback(async() => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/myInfo`, config);
            return response.data;
        } catch(error){
            console.error("exerciseService.myInfo에러", error);
            throw error;
        }
    }, []);

    const deleteExerciseLog = useCallback(async(logId) => {
        try{
            const config = getAuthHeaders();
            const response = await axios.delete(`${baseURL}/api/exercise/deleteExercise`, {
                params: { id: logId },
                ...config
            });
            return response.data;
        } catch (error){
            console.error("운동 기록 삭제 실패", error);
            throw error;
        }
    }, [])

    const updateExerciseLog = useCallback(async (exercisePayload) => {
        try {
            const config = getAuthHeaders();
            const response = await axios.put(`${baseURL}/api/exercise/updateExerciseLog`, exercisePayload, {
                ...config,
                headers: {
                    ...config.headers,
                    'Content-Type': 'application/json'
                }
            });
            return response.data;
        } catch (error) {
            console.error("운동 기록 수정 실패:", error);
            throw error;
        }
    }, []);

    const getExerciseLogById = useCallback(async (id) => {
        try {
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/exerciseLog/${id}`, config);
            return response.data.result; // Backend returns { result: ExercisePayloadDto }
        } catch (error) {
            console.error("ID로 운동 기록 조회 실패:", error);
            throw error;
        }
    }, []);



    return useMemo(() => ({ getExerciseLog, getAllRecordedDates, addExerciseLog, myInfo, deleteExerciseLog, updateExerciseLog, getExerciseLogById }), 
    [getExerciseLog, getAllRecordedDates, addExerciseLog, myInfo, deleteExerciseLog, updateExerciseLog, getExerciseLogById]);
}

import axios from "axios";
import getAuthHeaders from "../utils/authHeader";
import baseURL from '../../../commons/util/apiBaseURL';

export default function useRoutineService(){

    // 루틴 목록 가져오기
    const getMyRoutineList = async() => {
        try {
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/getRoutineList`, {
                ...config
            });

            const actualRoutineData = response.data.result;
            if (Array.isArray(actualRoutineData)) {
                // console.log("루틴 목록 데이터:", actualRoutineData);
                return actualRoutineData;
            } else {
                // console.log("서버로부터 받은 데이터가 배열 형식이 아닙니다. 빈 배열을 반환합니다.");
                return [];
            }

        } catch (err){
            console.error("루틴 정보 불러오기 에러:", err);
            throw err;
        }
    }

    // 루틴 등록하기
    const addRoutine = async(routineData) => {
        try{
            const config = getAuthHeaders();
            console.log("try 실행2",config);
            const response = await axios.post(`${baseURL}/api/exercise/addRoutineAndExercises`, routineData, {
                headers: {
                    'Content-Type': 'application/json',
                    ...config.headers
                },
                withCredentials: config.withCredentials
            });
            return response.data;
        } catch (error){
            console.error("루틴 등록 실패:", error);
            throw error;
        }
    }

    // 루틴 삭제하기
    const deleteRoutine = async(id) => {
        try {
            const config = getAuthHeaders();
            const response = await axios.delete(`${baseURL}/api/exercise/deleteRoutine`, {
                ...config,
                params: {id}
            })
            // console.log("루틴삭제 성공. 삭제 데이터:", response.data)
            return response.data;
        } catch (error){
            console.error("routineService.js 에러", error);
            throw error;
        }
    }


    // 루틴 수정하기
    const updateRoutine = async(routineData) => {
        try {
            const config = getAuthHeaders();
            const response = await axios.put(`${baseURL}/api/exercise/updateRoutine`, routineData, {
                ...config,
                headers: {
                    ...config.headers,
                    'Content-Type': 'application/json'
                },
            });
            // console.log("루틴 수정 성공. 수정 데이터:", response.data);
            return response.data;
        } catch (error) {
            console.error("루틴 수정 실패:", error);
            throw error;
        }
    }

    // 루틴 ID로 상세 정보 가져오기
    const getRoutineById = async(routineId) => {
        try {
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/routine/${routineId}`, {
                ...config
            });
            // console.log("루틴 상세 정보:", response.data.result);
            return response.data.result;
        } catch (error) {
            console.error("루틴 상세 정보 불러오기 에러:", error);
            throw error;
        }
    }

    return {getMyRoutineList, addRoutine, deleteRoutine, updateRoutine, getRoutineById};
}
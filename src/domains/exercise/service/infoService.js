import axios from "axios"
import { useCallback, useMemo } from "react";
import getAuthHeaders from "../utils/authHeader";
import baseURL from '../../../commons/util/apiBaseURL';

export default function useInfoService(){
    
    const inputBodyInfo = useCallback(async (formData) => {
        const config = getAuthHeaders();
        const response = await axios.post(`${baseURL}/api/exercise/bodyInfo`, formData, config);
        return response.data;
    }, []);

    const getBodyInfo = useCallback(async() => {
        const token = localStorage.getItem("token");
        if(!token){
            throw new Error("토큰이 없습니다. 로그인이 필요합니다.");
        }

        try {
            const response = await axios.get(`${baseURL}/api/exercise/bodyInfo`,{
                headers: {
                    Authorization: `Bearer ${token}`
                },
                withCredentials: true
            });
            return response.data;
        } catch (error) {
            console.error("토큰 검증 중 에러 발생:", error);
            throw error;
        }
    }, []);

    const getBodyInfoList = useCallback(async() => {
        try{
            const config = getAuthHeaders();
            const result = await axios.get(`${baseURL}/api/exercise/bodyInfoList`, config);
            // console.log(result.data);
            return result.data;
        } catch (error){
            console.error("infoService.getBodyInfoList 에러!!", error);
            throw error;
        }
    }, [])

    const getMyPhotoCount = useCallback(async() => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/photoCount`, config);
            return response.data;
        } catch (error){
            console.error("service.getMyPhotoCount 에러!", error);
            throw error;
        }
    })




    return useMemo(() => ({inputBodyInfo, getBodyInfo, getBodyInfoList, getMyPhotoCount}), 
    [inputBodyInfo, getBodyInfo, getBodyInfoList, getMyPhotoCount]);

}
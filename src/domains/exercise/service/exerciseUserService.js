import { useCallback, useMemo } from "react";
import getAuthHeaders from "../utils/authHeader";
import axios from "axios";
import baseURL from '../../../commons/util/apiBaseURL';

export default function useExerciseUserService (){

    const userInfo = useCallback(async(userId) => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/user/userInfo`, {
                ...config,
                params: {userId}
            });
            // console.log("서비스호출", response.data);
            return response.data;
        } catch (error){
            console.error("exerciseUserService.userInfo 에러", error)
            throw error;
        }
    }, [])

    return useMemo(() => ({userInfo}),
    [userInfo])

}
import axios from "axios"
import baseURL from "../util/apiBaseURL";
import getAuthHeaders from "../../domains/exercise/utils/authHeader.js";

import { store } from "../../redux/store";
import { updateUserAction } from "../../redux/authSlice";

export default function useUserService(){

    const register = async(userInfo) => {
        const response = await axios.post(`${baseURL}/api/user/register`, userInfo);
        return response.data;
    };

    const login = async(credential) => {
        const response = await axios.post(`${baseURL}/api/user/login`, credential);
        return response.data;
    };

    const verifyToken = async (token) => {
        const response = await axios.get(`${baseURL}/api/user/verify-token`,  {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    }

    const updateUserProfile = async (formData, token) => {
        const response = await axios.put(`${baseURL}/api/user/update`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${token}`
            }
        });

        if (response.data.success && response.data.data) {
            const { nickname, img } = response.data.data;
            store.dispatch(updateUserAction({ nickname, img }));
        }

        return response.data;
    };

    const getUserInfo = async () => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/user/getUserInfo`, config)
            console.log(response.data);
            return response.data;
        } catch (error){
            console.error("정보불러오기에러", error);
            throw error;
        }


    }

    const checkDuplicate = async (accountName) => {
        try {
            const response = await axios.get(`${baseURL}/api/user/checkDuplicate`, {
                params: { accountName }
            });
            return response.data;
        } catch (error) {
            console.error("중복확인 에러:", error);
            throw error;
        }
    };
    
    return {register, login, verifyToken, updateUserProfile, getUserInfo, checkDuplicate};
}


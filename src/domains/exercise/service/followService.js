import { useCallback, useMemo } from "react";
import getAuthHeaders from "../utils/authHeader";
import axios from "axios";
import baseURL from '../../../commons/util/apiBaseURL';

export default function useFollowService(){

    const isFollow = useCallback(async(followingId) => {
        try{
            const config = getAuthHeaders();
            // 둘 다 가능하지만 현재 쓰이는 코드가 더 직관적이며 안전
            // const response = await axios.get(`http://localhost:8080/api/exercise/follow/isFollow?followingId=${followingId}`, config);
            const response = await axios.get(`${baseURL}/api/exercise/follow/isFollow`, {
                ...config,
                params: {followingId}
            });
            // console.log(response.data);
            return response.data;
        } catch(error){
            console.error("followService.isFollow 에러", error);
            throw error;
        }
    }, [])

    const clickFollow = useCallback(async(followingId) => {
        try{
            const config = getAuthHeaders();
            const response = await axios.post(`${baseURL}/api/exercise/follow/clickFollow`, {}, {
                ...config,
                params: {followingId}
            });
            // console.log(response.data);
            return response.data;
        } catch(error){
            console.error("followService.clickFollow 에러", error);
            throw error;
        }
    }, [])

    const followingCount = useCallback(async() => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/follow/followingCount`, config);
            // console.log("팔로잉",response.data);
            return response.data;
        } catch (error){
            console.error("followService.followingCount 에러", error)
            throw error;
        }
    }, [])

    const followerCount = useCallback(async() => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/follow/followerCount`, config);
            return response.data;
        } catch (error){
            console.error("followService.followerCount 에러", error)
            throw error;
        }
    }, [])

    const followingList = useCallback(async() => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/follow/followingList`, config);
            return response.data;
        } catch (error){
            console.error("followService.followingList 에러", error);
            throw error;
        }
    }, [])

    const followList = useCallback(async() => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/follow/followList`, config);
            return response.data;
        } catch (error){
            console.error("followService.followList 에러", error);
            throw error;
        }
    }, [])


    return useMemo (() => ({isFollow, clickFollow, followingCount, followerCount, followingList, followList}), 
    [isFollow, clickFollow, followingCount, followerCount, followingList, followList])
}
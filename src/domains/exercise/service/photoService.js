import { useCallback, useMemo } from "react";
import getAuthHeaders from "../utils/authHeader";
import axios from "axios";
import baseURL from '../../../commons/util/apiBaseURL';

export default function usePhotoService(){

    const addExercisePhoto = useCallback(async(selectedFile, photoData) => {
        try{
            const config = getAuthHeaders();
            const formData = new FormData();
            formData.append("image", selectedFile);
            
            // Append fields from photoData individually
            Object.keys(photoData).forEach(key => {
                formData.append(key, photoData[key]);
            });

            const response = await axios.post(`${baseURL}/api/exercise/photo`, formData, {
                headers: {
                    'Authorization': config.headers.Authorization
                },
                withCredentials: config.withCredentials
            });
            return response.data;
        } catch (error){
            console.error("사진 등록 실패:", error);
            throw error;
        }
    }, [])

    // 사진 수정
    const editExercisePhoto = useCallback(async(photoId, photoData) => {
        try {
            const config = getAuthHeaders();
            const response = await axios.put(
                `${baseURL}/api/exercise/photo/${photoId}`,
                photoData,
                config
            );
            return response.data;
        } catch (error) {
            console.error("사진 수정 실패(photoService.js)", error);
            throw error;
        }
    }, [])

    // 이미지 수정?
    const editExercisePhotoWithImage = useCallback(async (formData, photoId) => {
        try {
            const config = getAuthHeaders();

            const response = await axios.put(
                `${baseURL}/api/exercise/photo/${photoId}`,
                formData,
                {
                    headers: {
                        'Authorization': config.headers.Authorization,
                        'Content-Type': 'multipart/form-data'
                    },
                    withCredentials: config.withCredentials
                }
            );
            return response.data;
        } catch (error) {
            console.error("사진 수정 실패(photoService.js)", error);
            throw error;
        }
    }, []);


    // 사진 삭제
    const deleteExercisePhoto = useCallback(async(id) => {
        try {
            const config = getAuthHeaders();
            const response = await axios.delete(`${baseURL}/api/exercise/photo`, {
                ...config,
                params: {id}
            });
            return response.data;
        } catch (error) {
            console.error("사진 삭제 실패(photoService.js)", error);
            throw error;
        }
    }, [])


    // 나의 사진만(사진리스트. 상세보기 아님)
    const getMyPhotoList = useCallback(async() => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/photoList`, {
                ...config
            });
            console.log(response.data);
            return response.data;
        } catch(error){
            console.error("사진 불러오기 에러(photoService.js)", error);
            throw error;
        }
    }, [])

    // 전체 사진(사진리스트. 상세보기 아님)
    const getAllPhotoList = useCallback(async(searchTerm = '', page = null, size = null) => {
        try{
            const config = getAuthHeaders();
            const params = { searchTerm };
            if (page !== null && size !== null) {
                params.page = page;
                params.size = size;
            }
            
            const response = await axios.get(`${baseURL}/api/exercise/allPhotoList`, {
                ...config,
                params: params
            });
            console.log(response.data);
            return response.data;
        } catch(error){
            console.error("사진 불러오기 에러(photoService.js)", error);
            throw error;
        }
    }, [])

    // 사진 디테일 확인
    const getPhotoDetail = useCallback(async(id) => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/photoDetail/${id}`, config, {
                ...config
            });
            return response.data;
        } catch(error){
            console.error("사진 디테일 확인 에러(photoService.js)", error);
            throw error;
        }
    }, [])

    // 사진별 좋아요 및 댓글 수
    const getPhotoLikeAndCommentCount = useCallback(async(id) => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/photoLikeAndCommentCount/${id}`, config, {
                ...config
            });
            return response.data;
        } catch (error){
            console.error("에러...photoService.js/getPhotoLikeAndCommentCount", error)
            throw error;
        }
    }, [])



    // 좋아요 여부 확인
    const checkLike = useCallback(async(id) => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/isLiked/${id}`, config, {
                ...config
            });
            return response.data;
        } catch (error){
            console.error("에러...photoService.js/checkLike", error)
            throw error;
        }
    }, [])

    // 좋아요 아이콘 클릭
    const clickLike = useCallback(async(id) => {
        try{
            const config = getAuthHeaders();
            const response = await axios.post(`${baseURL}/api/exercise/clickLike/${id}`, config, {
                ...config
            });
            console.log("좋아요아이콘클릭",response.data);
            return response.data;
        } catch (error){
            console.error("에러...photoService.js/clickLike", error)
            throw error;
        }
    }, [])

    // 댓글 리스트 가져오기
    const getPhotoCommentList = useCallback(async(id) => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/photoCommentInfo/${id}`, config, {
                ...config
            });
            return response.data;
        } catch (error){
            console.error("에러...photoService.js/getPhotoCommentList", error)
            throw error;
        }
    }, [])

    // 댓글 작성
    const writeComment = useCallback(async(id, content) => {
        try{
            const config = getAuthHeaders();
            const response = await axios.post (`${baseURL}/api/exercise/photoComment/${id}`, {content}, 
                config, 
            );
            return response.data;
        } catch (error){
            console.error("에러...photoService.js/writeComment", error)
            throw error;
        }
    }, [])

    // 댓글 수정
    const updateComment = useCallback(async(commentId, content) => {
        try {
            const config = getAuthHeaders();
            const response = await axios.put(
                `${baseURL}/api/exercise/photoComment/${commentId}`,
                { content }, // 요청 본문에 수정할 내용 전달
                config
            );
            return response.data;
        } catch (error) {
            console.error("댓글 수정 실패(photoService.js)", error);
            throw error;
        }
    }, []);

    // 댓글 삭제
    const deleteComment = useCallback(async(commentId) => {
        try {
            const config = getAuthHeaders();
            const response = await axios.delete(
                `${baseURL}/api/exercise/photoComment/${commentId}`,
                config
            );
            return response.data;
        } catch (error) {
            console.error("댓글 삭제 실패(photoService.js)", error);
            throw error;
        }
    }, []);



    // 사진 좋아요 개수
    const likeCount = useCallback(async() => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/likeCount`, config);
            return response.data;
        } catch (error){
            console.error("에러...photoService.js/likeCount", error)
            throw error;
        }
    }, [])

    // 내가 좋아요한 사진 리스트
    const likePhotoList = useCallback(async() => {
        try{
            const config = getAuthHeaders();
            const response = await axios.get(`${baseURL}/api/exercise/likePhotoList`, {
                ...config
            });
            // console.log("서비스 사진리스트",response.data);
            return response.data;
        } catch (error){
            console.error("에러.photoService.js/likePhotolist", error);
            throw error;
        }
    }, [])



    return useMemo(() => ({addExercisePhoto, getMyPhotoList, getAllPhotoList, getPhotoDetail, getPhotoLikeAndCommentCount, 
        checkLike, clickLike, getPhotoCommentList, writeComment, updateComment, deleteComment, editExercisePhoto, deleteExercisePhoto,
        editExercisePhotoWithImage, likeCount, likePhotoList}),
    [addExercisePhoto, getMyPhotoList, getAllPhotoList, getPhotoDetail, getPhotoLikeAndCommentCount, 
        checkLike, clickLike, getPhotoCommentList, writeComment, updateComment, deleteComment, editExercisePhoto, deleteExercisePhoto,
        editExercisePhotoWithImage, likeCount, likePhotoList])

}
import axios from "axios";

export default function useChallengeService() {
    // 만드는중
    const getChallengeList = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            throw new Error("로그인이 필요합니다.");
        }
        const response = await axios.get("http://localhost:8080/goal/challengeList", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    }



    return { getChallengeList };
}
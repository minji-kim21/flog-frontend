// import {useNavigate} from "react-router-dom";
// import {useDispatch} from "react-redux";
// import useUserService from "../../../commons/service/userService.js";
// import {useEffect} from "react";
// import {loginAction} from "../../../redux/authSlice.js";

// export default function useAuthGuard(onAuthenticated){
//     const navigate = useNavigate();
//     const dispatch = useDispatch();
//     const userService = useUserService();

//     useEffect(() => {
//         const verify = async () => {
//             const token = localStorage.getItem("token");
//             if(!token){
//                 navigate("/");
//                 return;
//             }
//             try {
//                 const verifiedUserData = await userService.verifyToken(token);
//                 const {id, nickname, img} = verifiedUserData;
//                 dispatch(loginAction({ id, nickname, img }));

//                 if(onAuthenticated){
//                     await onAuthenticated(id);
//                 }
//             } catch (error) {
//                 console.error("인증 실패:", error);
//                 localStorage.removeItem("token");
//                 navigate("/");
//             }
//         };
//         verify();
//     }, [dispatch, navigate, userService, onAuthenticated]);
// }

// src/domains/exercise/service/authGuard.js


import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux"; // Redux 상태를 읽기 위해 추가
import { useEffect } from "react";

export default function useAuthGuard(onAuthenticated) {
    const navigate = useNavigate();
    const authInfo = useSelector((state) => state.auth); // Redux에서 authInfo 가져오기

    useEffect(() => {
        // Redux authInfo가 로드되었고, 사용자 ID가 없는 경우
        if (authInfo && !authInfo.id) {
            navigate("/"); // 로그인 페이지로 리다이렉션
            return;
        }

        // 인증된 사용자이고, onAuthenticated 콜백이 있다면 실행
        if (authInfo && authInfo.id && onAuthenticated) {
            onAuthenticated(authInfo.id);
        }
    }, [authInfo, navigate, onAuthenticated]);
}
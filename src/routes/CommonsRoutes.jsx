import { Route, Routes } from "react-router-dom";
import Login from "../commons/pages/Login.jsx";
import { useSelector } from "react-redux";
import Home from "../commons/pages/Home.jsx";
import Register from "../commons/pages/Register.jsx";
import Error from "../commons/pages/Error.jsx";
import OAuthCallback from "../commons/components/OAuthCallBack.jsx";
import KakaoCallback from "../commons/components/KakaoCallBack.jsx";
import NaverCallback from "../commons/components/NaverCallback.jsx";
import EditUserInfo from "../commons/pages/EditUserInfo.jsx";
import RegisterWelcome from "../commons/pages/RegisterWelcome.jsx";

export default function CommonsRoutes(){

    const authInfo = useSelector((state) => state.auth);

    return(
        <Routes>
            {/* 소셜로그인 */}
            <Route path="/oauth/callback" element={<OAuthCallback/>} />
            <Route path="/oauth/kakao" element={<KakaoCallback />} />
            <Route path="/oauth/naver" element={<NaverCallback />} />
            <Route path="/" element={
                authInfo?.id ? (
                    <div style={{ paddingBottom: "calc(60px + env(safe-area-inset-bottom))" }}>
                        <Home />
                    </div>
                ) : (
                    <Login />
                )
            }/>
            <Route path="/register" element={<Register />} />
            <Route path="/welcome" element={<RegisterWelcome />} />
            <Route path="/editInfo" element={<EditUserInfo/>} />
            <Route path="*" element={<Error />} />
        </Routes>
    )
}
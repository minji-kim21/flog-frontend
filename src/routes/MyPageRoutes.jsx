import { Route, Routes } from "react-router-dom";
import MyPage from "../domains/mypage/pages/MyPage";


export default function MyPageRoutes() {
    return (
        <Routes>
            <Route path="/" element={<MyPage />} />
            {/* 여기에 마이 페이지 관련 추가 라우트가 있다면 여기에 작성 */}
        </Routes>
    );
}
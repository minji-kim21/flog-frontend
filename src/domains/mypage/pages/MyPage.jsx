import { useDispatch } from "react-redux";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import TopNavigation from "../../../commons/components/TopNavigation";
import '../css/MyPage.css';
import usePageService from "../../../commons/service/pageService";
import { logoutAction } from "../../../redux/authSlice"

export default function MyPage() {

    const dispatch = useDispatch();
    const {goToHome, goToBack} = usePageService();

    const handleLogout = () => {
        dispatch(logoutAction());
        localStorage.removeItem("token");
        goToHome();
    }

    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col" onClick={goToBack}>
                        뒤로가기 버튼
                    </div>
                </div>



                <div className="row">
                    <div className="col">
                        <div onClick={handleLogout}>
                            로그아웃 버튼
                        </div>                        
                    </div>
                </div>

                <BottomNavigation />
            </div>
        </>
    );
}
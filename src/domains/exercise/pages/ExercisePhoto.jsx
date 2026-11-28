import { useState, useEffect } from "react";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import TopNavigation from "../../../commons/components/TopNavigation";
import ExerciseTabNavi from "../components/ExerciseTabNavi";
import useExPageService from "../service/exPageService";
import "../css/Photo/ExercisePhoto.css";
import MyPhotoList from "../components/photo/MyPhotoList";
import AllPhotoList from "../components/photo/AllPhotoList";
import AddPlusButton from "../components/AddPlusButton.jsx";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../redux/authSlice.js";
import SessionTimeoutModal from "../components/commons/SessionTimeoutModal.jsx";
import usePageService from "../../../commons/service/pageService.js";

export default function ExercisePhoto (){

    
    const [isOn, setIsOn] = useState(true);
    const [searchTerm, setSearchTerm] = useState(''); // State for search term (what user types)
    const [finalSearchTerm, setFinalSearchTerm] = useState(''); // State that actually triggers search
    const [isModalOpen, setIsModalOpen] = useState(false);
    const pageService = usePageService();
    const dispatch = useDispatch();

    const {goToAddPhoto} = useExPageService();

    const handleModalClose = () => {
        dispatch(logoutAction());
        pageService.goToHome();
    };

    const checkAuthToken = () => {
        const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
        if (!token) {
            setIsModalOpen(true);
            return false;
        }
        return true;
    };

    useEffect(() => {
        if (!checkAuthToken()) return;
    }, []);

    const handleToggle = (e) => {
        const checked = e.target.checked;
        setIsOn(checked);
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            setFinalSearchTerm(searchTerm);
        }
    };

    // Debounce search term for typing
    useEffect(() => {
        const timerId = setTimeout(() => {
            setFinalSearchTerm(searchTerm);
        }, 100); // Reduced debounce time to 300ms

        return () => {
            clearTimeout(timerId);
        };
    }, [searchTerm]);

    const photoBox = () => {
        // Pass finalSearchTerm to AllPhotoList
        return(
            <AllPhotoList searchTerm={finalSearchTerm}/>
        )
    }

    const handleAddButtonClick = () => {
        {goToAddPhoto()}
    };

    return(
        <>
            <div className="container">
                <TopNavigation/>
                <ExerciseTabNavi/>
                
                {/* 토글버튼 */}
                {/* <div className="row">
                    <div className="col mt-3">
                        <div className="row">
                            <div className="col">
                                <div className="form-check form-switch">
                                    <input className="form-check-input ex-photo-private-switch" type="checkbox" 
                                    role="switch" id="flexSwitchCheckDefault" checked={isOn} onChange={handleToggle} />
                                    <label className="form-check-label" htmlFor="flexSwitchCheckDefault">
                                        {isOn ? '모든 피드' : '나의 피드'}
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col m-3">
                        <div className="row justify-content-end">
                            <div className="col-auto">
                                <i className="fa-regular fa-square"></i>
                            </div>
                            <div className="col-auto p-0">
                                <i className="fa-solid fa-border-all"></i>
                            </div>
                        </div>
                    </div>
                </div> */}

                <div className="row ex-photo-search-box-wrapper">
                    <div className="col ex-photo-search-box">
                        <i className="fa-solid fa-magnifying-glass ex-default-color"></i>
                        <input 
                            className="ex-photo-search"
                            placeholder="검색" 
                            value={searchTerm} 
                            onChange={handleSearchChange}
                            onKeyDown={handleKeyDown}
                        />
                    </div>
                </div>

                <div className="row">
                    <div className="col ex-photo-photoList">
                        {/* 불러올 내용들 */}
                        {photoBox()}
                    </div>
                </div>



                <BottomNavigation/>
            </div>
            {/*<button className="btn btn-dark rounded-pill ex-photo-bottom-add-btn" onClick={goToAddPhoto}>인증 하러가기</button>*/}

            <AddPlusButton onClick={handleAddButtonClick} />
            <SessionTimeoutModal isOpen={isModalOpen} onClose={handleModalClose} />
        </>
    )
}
import BottomNavigation from "../../../../commons/components/BottomNavigation";
import usePageService from "../../../../commons/service/pageService.js";
import useExPageService from "../../service/exPageService.js";
import React, {useEffect, useState} from "react";
import useExerciseService from "../../service/exerciseService.js";
import "../../css/follow/FollowerList.css"; // CSS 파일 import
import useFollowService from "../../service/followService.js";
import FollowList from "../../components/follow/FollowList.jsx";
import FollowingList from "../../components/follow/FollowingList.jsx";
import usePhotoService from "../../service/photoService.js";
import LikePhotoList from "../../components/follow/LikePhotoList.jsx";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../../redux/authSlice.js";
import SessionTimeoutModal from "../../components/commons/SessionTimeoutModal.jsx";

export default function FollowerList(){
    const [myInfo, setMyInfo] = useState(null);
    const [activeTab, setActiveTab] = useState(0);
    const [followCount, setFollowCount] = useState(null);
    const [followingCount, setFollowingCount] = useState(null);
    const [likeCount, setLikeCount] = useState(null);
    const exPageService = useExPageService();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const dispatch = useDispatch();

    const {goToBack, goToHome} = usePageService()
    const exerciseService = useExerciseService()

    const handleModalClose = () => {
        dispatch(logoutAction());
        goToHome();
    };

    const checkAuthToken = () => {
        const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
        if (!token) {
            setIsModalOpen(true);
            return false;
        }
        return true;
    };

    const followService = useFollowService();
    const photoService = usePhotoService();



    const getMyInfo = async () => {
        if (!checkAuthToken()) return;
        try {
            const res = await exerciseService.myInfo();
            if(res.result){
                setMyInfo(res.result);
                console.log(res.result);
            } else {
                setMyInfo(null);
            }
        } catch (error) {
            if (error.response && error.response.status === 401) {
                setIsModalOpen(true);
            } else {
                console.error("유저정보 조회 실패:", error);
                setMyInfo(null);
            }
        }
    };

    const getFollowerCount = async() => {
        if (!checkAuthToken()) return;
        try {
            const res = await followService.followerCount();
            if(res.result){
                setFollowCount(res.result);
            } else {
                setFollowCount(null);
            }
        } catch (error){
            if (error.response && error.response.status === 401) {
                setIsModalOpen(true);
            } else {
                console.error("getFollowCount 실패:", error);
            }
        }
    }

    const getFollowingCount = async() => {
        if (!checkAuthToken()) return;
        try {
            const res = await followService.followingCount();
            if(res.result){
                setFollowingCount(res.result);
            } else {
                setFollowingCount(null);
            }
        } catch (error){
            if (error.response && error.response.status === 401) {
                setIsModalOpen(true);
            } else {
                console.error("getFollowCount 실패:", error);
            }
        }
    }

    const getLikeCount = async() => {
        if (!checkAuthToken()) return;
        try {
            const res = await photoService.likeCount();
            if(res.result){
                setLikeCount(res.result);
            } else {
                setLikeCount(null);
            }
        } catch (error){
            if (error.response && error.response.status === 401) {
                setIsModalOpen(true);
            } else {
                console.error("getLikeCount 실패:", error);
            }
        }
    }

    const updateCounts = () => {
        getFollowerCount();
        getFollowingCount();
    };

    useEffect(() => {
        getMyInfo();
        getFollowerCount();
        getFollowingCount();
        getLikeCount();
    }, []);

    const tabData = [
        { number: followCount ? (followCount?.toLocaleString()) : (0), label: '팔로워' },
        { number: followingCount ? (followingCount?.toLocaleString()) : (0), label: '팔로잉' },
        { number: likeCount ? (likeCount?.toLocaleString()) : (0), label: '좋아요' } // 필요에 따라 세 번째 탭 라벨/숫자 조정
    ];

    const tabCount = tabData.length;
    const sliderLeft = `${(100 / tabCount) * activeTab + (100 / tabCount) / 2}%`;

    const handleTabClick = (index) => {
        setActiveTab(index);
    };

    return(
        <>
            <div className="container">

                {/* 페이지 헤더 */}
                <div className="ex-detailPhoto-wrapper">
                    <div className="ex-detailPhoto-header">
                        <button type='button' className='ex-detailPhoto-back-btn' onClick={goToBack}>
                            <i className="fa-solid fa-chevron-left text-small me-2"></i>
                        </button>
                        {myInfo && (
                            <span className="ex-follow-nickname text-small">{myInfo.nickname}</span>
                        )}
                    </div>
                </div>

                {/* 탭 섹션 */}
                <div className="ex-follow-tabs">
                    {/* 슬라이딩 밑줄 */}
                    <div className="row position-relative">
                        {/* 탭 버튼들 */}
                        {tabData.map((tab, index) => (
                            <div
                                key={index}
                                className={`col text-center ex-follow-tab ${activeTab === index ? 'active' : ''}`}
                                onClick={() => handleTabClick(index)}
                            >
                                <div className="ex-follow-tab-number">{tab.number}</div>
                                <div className="ex-follow-tab-label">{tab.label}</div>
                            </div>
                        ))}

                        {/* 슬라이더를 row 내부로 옮김 */}
                        <div className="ex-follow-tab-slider" style={{left: sliderLeft}}>
                            <div className="ex-follow-tab-slider-line"/>
                        </div>
                    </div>

                </div>

                {/* 탭 컨텐츠 영역 */}
                <div className="ex-follow-content">
                    {activeTab === 0 && (
                        <FollowList onUpdate={updateCounts} />
                    )}
                    {activeTab === 1 && (
                        <FollowingList onUpdate={updateCounts} />
                    )}
                    {activeTab === 2 && (
                        <div>
                            {/* 세번째 탭 컨텐츠 */}
                            <LikePhotoList onUpdate={updateCounts} />
                        </div>
                    )}
                </div>

                <BottomNavigation/>
            </div>
            <SessionTimeoutModal isOpen={isModalOpen} onClose={handleModalClose} />
        </>
    )
}
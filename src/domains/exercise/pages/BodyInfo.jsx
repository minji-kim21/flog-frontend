import { useEffect, useState, useRef } from "react";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import TopNavigation from "../../../commons/components/TopNavigation";
import ExerciseTabNavi from "../components/ExerciseTabNavi";
import "../css/BodyInfo.css";
import 'react-calendar/dist/Calendar.css';
import "react-datepicker/dist/react-datepicker.css";
import useInfoService from "../service/infoService";
import useExerciseService from "../service/exerciseService";
import { useSelector, useDispatch } from "react-redux";
import "../css/exerciseCommons/ExFont.css"
import BodyTrend from "../components/body/BodyTrend";
import MyPhotoList from "../components/photo/MyPhotoList";
import useFollowService from "../service/followService";
import useExPageService from "../service/exPageService";
import baseURL from "../../../commons/util/apiBaseURL";
import AlertModal from "../components/commons/AlertModal";
import usePageService from "../../../commons/service/pageService";
import useExerciseGymService from "../service/exerciseGymService";
import { Modal } from "react-bootstrap";
import { loadKakaoMapScript } from '../service/kakaoMapLoader.js';
import gymMap from '../../../assets/gymMap.png'
import { logoutAction } from "../../../redux/authSlice.js";
import SessionTimeoutModal from "../components/commons/SessionTimeoutModal.jsx";

export default function BodyInfo(){

    const [gyms, setGyms] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showGymModal, setShowGymModal] = useState(false);
    const [userLocation, setUserLocation] = useState(null);
    const [selectedGym, setSelectedGym] = useState(null);
    const [map, setMap] = useState(null);
    const mapRef = useRef(null);
    const dispatch = useDispatch();

    const exerciseGymService = useExerciseGymService();
    const pageService = usePageService();

    const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
    const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState({
        title: '',
        message: ''
    })

    const handleSessionModalClose = () => {
        dispatch(logoutAction());
        pageService.goToHome();
    };

    const checkAuthToken = () => {
        const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
        if (!token) {
            setIsSessionModalOpen(true);
            return false;
        }
        return true;
    };

    const showAlertModal = (title, message) => {
        setModalContent({ title, message });
        setIsAlertModalOpen(true);
    }

    const exerciseService = useExerciseService();
    const infoService = useInfoService();
    const followService = useFollowService();
    const { goToFollowerList } = useExPageService();
    
    const [myInfo, setMyInfo] = useState(null);
    const [myAct, setMyAct] = useState(null);
    const [followCount, setFollowCount] = useState(null);
    const [followingCount, setFollowingCount] = useState(null);

    const [activeTab, setActiveTab] = useState('trend'); // 'trend' or 'shot'


    const getMyInfo = async () => {
        if (!checkAuthToken()) return;
        try {
            const res = await exerciseService.myInfo();
            if(res.result){
                setMyInfo(res.result);
                // console.log(res.result);
            } else {
                setMyInfo(null);
            }
        } catch (error) {
            if (error.response && error.response.status === 401) {
                setIsSessionModalOpen(true);
            } else {
                console.error("유저정보 조회 실패:", error);
                setMyInfo(null);
            }
        }
    };

    const getMyAct = async() => {
        if (!checkAuthToken()) return;
        try {
            const res = await infoService.getMyPhotoCount();
            if(res.result){
                setMyAct(res.result);
            } else {
                setMyAct(null);
            }
        } catch (error){
            if (error.response && error.response.status === 401) {
                setIsSessionModalOpen(true);
            } else {
                console.error("getMyAct 실패:", error);
            }
        }
    }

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
                setIsSessionModalOpen(true);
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
                setIsSessionModalOpen(true);
            } else {
                console.error("getFollowCount 실패:", error);
            }
        }
    }


    const handleCloseGymModal = () => {
        setShowGymModal(false);
        setSelectedGym(null);
        setMap(null);
    };

    // 카카오맵 초기화
    const initializeMap = (latitude, longitude, gyms) => {
        if (!window.kakao || !window.kakao.maps) return;

        const container = mapRef.current;
        const options = {
            center: new window.kakao.maps.LatLng(latitude, longitude),
            level: 3
        };

        const kakaoMap = new window.kakao.maps.Map(container, options);
        setMap(kakaoMap);

        // 현재 위치 마커
        const userMarkerPosition = new window.kakao.maps.LatLng(latitude, longitude);
        const userMarker = new window.kakao.maps.Marker({
            position: userMarkerPosition,
            map: kakaoMap
        });

        // 현재 위치 인포윈도우
        const userInfoWindow = new window.kakao.maps.InfoWindow({
            content: '<div style="padding:5px; font-size:12px; font-weight:500;">현재 위치</div>'
        });
        userInfoWindow.open(kakaoMap, userMarker);

        // 헬스장 마커들
        gyms.forEach((gym, index) => {
            const markerPosition = new window.kakao.maps.LatLng(gym.y, gym.x);
            const marker = new window.kakao.maps.Marker({
                position: markerPosition,
                map: kakaoMap
            });

            const infoWindow = new window.kakao.maps.InfoWindow({
                content: `<div style="padding:8px; font-size:12px; width:150px;">
                    <strong>${gym.place_name}</strong><br/>
                    <span style="color:#666;">${gym.distance}m</span>
                </div>`
            });

            // 마커 클릭 이벤트
            window.kakao.maps.event.addListener(marker, 'click', () => {
                setSelectedGym(gym);
                infoWindow.open(kakaoMap, marker);
            });
        });
    };

    const handleSearchGyms = async () => {
        if (!checkAuthToken()) return;
        setIsLoading(true);

        try {
            await loadKakaoMapScript();

            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const { latitude, longitude } = position.coords;
                    setUserLocation({ latitude, longitude });

                    try {
                        const result = await exerciseGymService.searchNearbyGyms(latitude, longitude);
                        const gymList = result.documents || [];
                        setGyms(gymList);
                        setShowGymModal(true);

                        // 모달이 열린 후 지도 초기화
                        setTimeout(() => {
                            initializeMap(latitude, longitude, gymList);
                        }, 100);

                    } catch (error) {
                        if (error.response && error.response.status === 401) {
                            setIsSessionModalOpen(true);
                        } else {
                            console.error("헬스장 검색 실패:", error);
                            showAlertModal('알림', '주변 헬스장 정보를 가져오는 데 실패했습니다.');
                        }
                    } finally {
                        setIsLoading(false);
                    }
                },
                (error) => {
                    console.error("위치 정보 오류:", error);
                    showAlertModal('알림', '위치 정보를 가져올 수 없습니다. 기기 내 설정을 통해 위치 정보 접근을 허용해주세요.');
                    // alert("위치 정보를 가져올 수 없습니다.");
                    setIsLoading(false);
                }
            );
        } catch (error) {
            console.error("카카오맵 로드 실패:", error);
            showAlertModal('알림', '지도 서비스를 로드할 수 없습니다')
            // alert("지도 서비스를 로드할 수 없습니다.");
            setIsLoading(false);
        }
    };

    // 헬스장 목록 항목 클릭 시 지도에서 해당 위치로 이동
    const handleGymSelect = (gym) => {
        setSelectedGym(gym);
        if (map && window.kakao) {
            const position = new window.kakao.maps.LatLng(gym.y, gym.x);
            map.setCenter(position);
            map.setLevel(2); // 더 자세히 보기
        }
    };
    
    useEffect(() => {
        getMyInfo(), getMyAct(), getFollowerCount(), getFollowingCount();
    }, [])

    return(
        <>
            <div className="container">
                <TopNavigation/>
                <ExerciseTabNavi/>

                {/* 상단 인포 */}
                {myInfo && (
                    <div className="row">
                        <div className="col ">
                            <div className="row d-flex align-items-end">
                                <div className="col-auto pe-0">
                                    {myInfo.img ? (
                                        <img src={`${baseURL}${myInfo.img}`} alt="user profile"
                                             style={{ width: '5rem', height: '5rem', objectFit: 'cover' }}
                                             className="rounded-circle border mx-2"/>
                                    ):(
                                        <i className="fa-solid fa-circle-user ex-user-profile-icon"></i>
                                    )}
                                </div>
                                <div className="col">
                                    <div className="row">
                                        <div className="col ex-user-nickname">
                                            {myInfo.nickname}
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col text-center">
                                            <div className="row">
                                                <div className="col ex-sm-font ex-cursor" onClick={goToFollowerList}>
                                                    { followCount? (followCount?.toLocaleString()) : (0) }
                                                </div>
                                                <div className="col ex-sm-font ex-cursor" onClick={goToFollowerList}>
                                                    { followingCount ? (followingCount?.toLocaleString()) : (0) }
                                                </div>
                                                <div className="col ex-sm-font me-3">
                                                    { myAct? (myAct?.toLocaleString()) : (0) }
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col ex-sm-font ex-cursor" onClick={goToFollowerList}>
                                                    <span>팔로우</span>

                                                </div>
                                                <div className="col ex-sm-font ex-cursor" onClick={goToFollowerList}>
                                                    <span>팔로잉</span>
                                                </div>
                                                <div className="col ex-sm-font me-3" onClick={() => setActiveTab('shot')}>
                                                    <span>게시물 수</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* 주변 헬스장 찾기 버튼 - Bootstrap 클래스 제거 */}
                <div className="d-grid gap-2 mt-3 mx-1">
                    <button 
                        className="gym-finder-btn" 
                        onClick={handleSearchGyms} 
                        disabled={isLoading}
                    >
                        {/* {isLoading ? '검색 중...' : '내 주변 헬스장 찾기'} */}
                        {isLoading ? 
                        '검색 중...' 
                        : 
                        <>
                            <span>내 주변 헬스장 찾기 </span>
                            <img src={gymMap} style={{ width: '2rem', height: '2rem', objectFit: 'cover' }} /> 
                        </>}
                    </button>
                </div>

                {/* 헬스장 목록과 지도 모달 */}
                <Modal show={showGymModal} onHide={handleCloseGymModal} centered size="lg" className="gym-modal">
                    <Modal.Header closeButton>
                        <Modal.Title>내 주변 헬스장</Modal.Title>
                    </Modal.Header>
                    <Modal.Body className="p-0" style={{ height: '70vh' }}>
                        {gyms.length > 0 ? (
                            <div className="d-flex flex-column h-100">
                                <div className="gym-list-section" style={{ height: '50%', overflowY: 'auto' }}>
                                    <div className="gym-list-header">
                                        <h6 className="gym-list-title">
                                            헬스장 목록 
                                            <span className="gym-count-badge">{gyms.length}</span>
                                        </h6>
                                    </div>
                                    <div className="gym-list-container">
                                        {gyms.map((gym) => (
                                            <div
                                                key={gym.id}
                                                className={`gym-item ${selectedGym?.id === gym.id ? 'selected' : ''}`}
                                                onClick={() => handleGymSelect(gym)}
                                            >
                                                <div className="gym-item-content">
                                                    <div className="d-flex justify-content-between align-items-start">
                                                        <div className="flex-grow-1">
                                                            <div className="gym-name">{gym.place_name}</div>
                                                            <div className="gym-address">{gym.address_name}</div>
                                                            <span className="gym-distance">거리: {gym.distance}m</span>
                                                        </div>
                                                        <div className="ms-2">
                                                            <button
                                                                className="gym-detail-btn"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    window.open(gym.place_url, '_blank');
                                                                }}
                                                            >
                                                                상세보기
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div style={{ height: '50%', position: 'relative' }}>
                                    <div className="gym-map-header">
                                        <div className="gym-map-status">
                                            {selectedGym ? 
                                                `선택된 헬스장: ${selectedGym.place_name}` : 
                                                '목록에서 헬스장을 선택하세요'
                                            }
                                        </div>
                                    </div>
                                    <div 
                                        ref={mapRef} 
                                        style={{ 
                                            width: '100%', 
                                            height: 'calc(100% - 42px)' 
                                        }}
                                    ></div>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center p-4">
                                <p className="text-muted">주변에 헬스장이 없습니다.</p>
                            </div>
                        )}
                    </Modal.Body>
                </Modal>


                {/* 그래프 및 사진 버튼 */}
                <div className="row">
                    <div className="col my-3 mx-1">
                        <div className="row">
                            <div className="col">
                                <button 
                                    className={`w-100 btn ${activeTab === 'trend' ? 'btn-dark' : 'ex-bodyInfo-toggle-btn'} btn-sm`}
                                    onClick={() => setActiveTab('trend')}
                                >
                                    신체 변화 리포트
                                </button>
                            </div>
                            <div className="col ps-0">
                                <button 
                                    className={`w-100 btn ${activeTab === 'shot' ? 'btn-dark' : 'ex-bodyInfo-toggle-btn'} btn-sm`}
                                    onClick={() => setActiveTab('shot')}
                                >
                                    운동 인증 게시물
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <AlertModal
                    isOpen={isAlertModalOpen}
                    onClose={() => setIsAlertModalOpen(false)}
                    title={modalContent.title}
                    message={modalContent.message}
                />
                

                {/* 각각의 그래프 */}
                {activeTab === 'trend' && <BodyTrend />}
                {/* {activeTab === 'shot' && <BodyShot />} */}
                {activeTab === 'shot' && <MyPhotoList />}


                <BottomNavigation/>
            </div>
            <SessionTimeoutModal isOpen={isSessionModalOpen} onClose={handleSessionModalClose} />
        </>
    )
}
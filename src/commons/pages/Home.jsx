// import 부분 간단하게 변경 (중복 제거)
import setting from '../../assets/setting.png';
import { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from 'react-router-dom';
import { Modal } from 'react-bootstrap';
import BottomNavigation from "../components/BottomNavigation";
import TopNavigation from "../components/TopNavigation";
import TodayStatus from "../components/TodayStatus.jsx";
import QuickActionCards from "../components/QuickActionCards.jsx";
import '../css/Home.css'; // 중복 제거
import homeBanner from '../../assets/homeBanner.png';
import mealBanner from '../../assets/mealBanner3.png';
import exerciseBanner from '../../assets/exerciseBanner2.png';
import goalBanner from '../../assets/goalBanner2.png';
import accountBookBanner from '../../assets/accountBookBanner2.png';
import scheduleBanner from '../../assets/scheduleBanner2.png';
import { getTodayFormatted } from "../../domains/exercise/utils/datetimeUtils";
import useUserService from "../../commons/service/userService";
import { loginAction } from "../../redux/authSlice";
import usePageService from "../service/pageService.js";
import baseURL from "../util/apiBaseURL.js";
import useFireworks from '../util/fireWorks.jsx';
import useTypingEffect from '../../domains/accountbook/hook/useTypingEffect.js';
import todayLuckyButton from '../../assets/todayLuckyButton.png';
import luckyFlog from '../../assets/luckyFlog.png';
import exitImg from '../../assets/exit.png';
import luckyFlogVideo from '../../assets/luckyFlog.mp4';
import '../css/Fortune.css';
import luckyflogBanner from '../../assets/luckyflogBanner.png';

const bannerImages = [
    {
        src: homeBanner,
        alt: 'Home Banner'
        // link: '/meal'
    },
    {
        src: luckyflogBanner,
        alt: 'LuckyFlog Banner',
        link: '/luckyflog'
    },
    {
        src: mealBanner,
        alt: 'Meal Banner',
        link: '/meal'
    },
    {
        src: exerciseBanner,
        alt: 'Exercise Banner',
        link: '/exercise'
    },
    {
        src: goalBanner,
        alt: 'Goal Banner',
        link: '/goal'
    },
    {
        src: accountBookBanner,
        alt: 'Account Book Banner',
        link: '/accountbook'
    },
    {
        src: scheduleBanner,
        alt: 'scheduleBanner Banner',
        link: '/schedule'
    }

];

export default function Home(){
    const { updateUserProfile } = useUserService();
    const authInfo = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const pageService = usePageService();

    // 폭죽
    const { startFireworks, FireworksComponent, WelcomeMessage } = useFireworks();

    const [randomMessage, setRandomMessage] = useState('');

    useEffect(() => {
        const messages = [
            '오늘도 화이팅',
            '활짝 웃는 하루',
            '긍정 가득 하루',
            '웃음 가득 하루',
            '습관이 힘이다',
            '웃으며 시작해',
            '꾸준함이 답이다',
            '행복을 채우자',
            '나를 아껴요',
            '내 꿈은 이민규',
            '오늘도 소중히',
            '건강을 챙겨요',
            '기분 좋은 시작',
        ];
        const randomIndex = Math.floor(Math.random() * messages.length);
        setRandomMessage(messages[randomIndex]);
    }, []);

    // 이미지 클릭 시 파일 선택 창 열기
    const handleImageClick = () => {
        if (authInfo && fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    // 파일 선택 시 처리
    const handleFileChange = async (event) => {
        const file = event.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert('파일 크기는 5MB 이하로 선택해주세요.');
                return;
            }
            if (!file.type.startsWith('image/')) {
                alert('이미지 파일만 선택 가능합니다.');
                return;
            }

            const formData = new FormData();
            formData.append('imageFile', file);

            try {
                const token = localStorage.getItem('token');
                const response = await updateUserProfile(formData, token);
                if (response.success) {
                    dispatch(loginAction(response.data));
                    alert('프로필 이미지가 업데이트되었습니다.');
                } else {
                    alert(response.message || '프로필 이미지 업데이트에 실패했습니다.');
                }
            } catch (error) {
                console.error('이미지 업로드 실패:', error);
                alert('이미지 업로드에 실패했습니다.');
            }
        }
    };

    const handleBannerClick = (index, link) => {
        if (link === '/luckyflog') {
            handleShowFortuneModal();
        } else if (index === 0) {
            startFireworks();
        } else if (link) {
            navigate(link);
        }
    };

    const handleChatClick = () => {
      navigate('/test');
    };

    const [showFortuneModal, setShowFortuneModal] = useState(false);
    const [showVideoModal, setShowVideoModal] = useState(false);
    const [currentFortune, setCurrentFortune] = useState('');
    const [startTyping, setStartTyping] = useState(false);
    const typedFortune = useTypingEffect(startTyping ? currentFortune : '', 50);

    const fortunes = [
        "오늘은 새로운 기회가 찾아올 거예요.",
        "작은 성공들이 모여 큰 성과를 이룰 거예요.",
        "주변 사람들에게 친절을 베풀면 좋은 일이 생길 거예요.",
        "예상치 못한 행운이 당신을 기다리고 있어요.",
        "스스로를 믿고 나아가면 무엇이든 이룰 수 있어요.",
        "휴식이 필요한 날이에요. 잠시 쉬어가세요.",
        "새로운 것을 배우기에 좋은 날이에요.",
        "긍정적인 생각이 좋은 결과를 가져올 거예요.",
        "오랫동안 고민했던 문제가 해결될 기미가 보여요.",
        "건강에 신경 쓰면 더 활기찬 하루를 보낼 수 있어요."
    ];

    const handleShowFortuneModal = () => {
        const randomIndex = Math.floor(Math.random() * fortunes.length);
        setCurrentFortune(fortunes[randomIndex]);
        setShowVideoModal(true);
        setStartTyping(false); // Reset typing state
    };

    const handleVideoEnd = () => {
        setShowVideoModal(false);
        setShowFortuneModal(true);
    };

    const handleFortuneFlogClick = () => {
        setStartTyping(true);
    };

    const handleCloseFortuneModal = () => {
        setShowFortuneModal(false);
        setCurrentFortune('');
        setStartTyping(false);
    };

    return(
        <>
            <FireworksComponent />
            <WelcomeMessage />

            <div className="container">
                <TopNavigation/>
            </div>

            {/* Bootstrap 5 캐러셀 배너 - 전체 너비 */}
            <div id="mainBannerCarousel" className="carousel slide" data-bs-ride="carousel" style={{ height: '13rem', overflow: 'hidden' }}>
                {/* 인디케이터 */}
                <div className="carousel-indicators">
                    {bannerImages.map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            data-bs-target="#mainBannerCarousel"
                            data-bs-slide-to={index}
                            className={index === 0 ? "active" : ""}
                            aria-current={index === 0 ? "true" : "false"}
                            aria-label={`Slide ${index + 1}`}
                        ></button>
                    ))}
                </div>

                {/* 캐러셀 아이템들 */}
                <div className="carousel-inner">
                    {bannerImages.map((banner, index) => (
                        <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                            <div
                                onClick={() => handleBannerClick(index, banner.link)}
                                style={{ cursor: 'pointer' }}
                            >
                                <img
                                    src={banner.src}
                                    className="d-block w-100"
                                    alt={banner.alt}
                                    style={{
                                        height: '13rem',
                                        width: '100%',
                                        objectFit: '',
                                        backgroundColor: '#f8f9fa'
                                    }}
                                />
                                {/* 캡션 */}
                                <div className="carousel-caption d-none d-md-block">
                                    <h5 className="text-white fw-bold">{banner.title}</h5>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 네비게이션 버튼 */}
                <button className="carousel-control-prev" type="button" data-bs-target="#mainBannerCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#mainBannerCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

            <div className="container">
                {/* 사용자 정보 카드 */}
                <div className="row mt-4">
                    <div className="col">
                        {authInfo ? (
                            <div className="row align-items-center">
                                <div className="col-auto">
                                    <div
                                        onClick={handleImageClick}
                                        style={{ cursor: 'pointer', position: 'relative' }}
                                    >
                                        {authInfo.img ? (
                                            <img
                                                src={`${baseURL}${authInfo.img}`}
                                                alt="user profile"
                                                style={{
                                                    width: '4rem',
                                                    height: '4rem',
                                                    objectFit: 'cover'
                                                }}
                                                className="rounded-circle border"
                                            />
                                        ) : (
                                            // <img src={defaultProfile} alt="default profile" style={{ width: '4rem', height: '4rem', objectFit: 'cover' }} className="rounded-circle border" />
                                            <div
                                                className="rounded-circle bg-light border d-flex align-items-center justify-content-center"
                                                style={{ width: '4rem', height: '4rem' }}
                                            >
                                                <i className="fa-solid fa-user fs-3 text-muted"></i>
                                            </div>
                                        )}
                                        {/* 카메라 아이콘 오버레이 */}
                                        <div
                                            className="position-absolute bottom-0 end-0 bg-primary rounded-circle d-flex align-items-center justify-content-center"
                                            style={{
                                                width: '1.2rem',
                                                height: '1.2rem',
                                                transform: 'translate(25%, 25%)'
                                            }}
                                        >
                                            <i className="fa-solid fa-camera text-white" style={{ fontSize: '0.6rem' }}></i>
                                        </div>
                                    </div>

                                    {/* 숨겨진 파일 입력 */}
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileChange}
                                        accept="image/*"
                                        style={{ display: 'none' }}
                                    />
                                </div>
                                <div className="col">
                                    <p className="m-0 home-myInfo-fs-sm">
                                        {getTodayFormatted()}
                                    </p>
                                    <p className="home-myInfo-Title text-muted mb-0">
                                        <strong className="home-myInfo-color">{authInfo.nickname}</strong>님, {randomMessage}
                                    </p>
                                </div>
                                <div className="col-auto text-end home-myInfo-setting-btn">
                                    {/* <img src={setting} alt="setting" style={{ height: '2rem' }} onClick={pageService.goToEditInfo} /> */}
                                    {/* <i className="fa-solid fa-gear" onClick={pageService.goToEditInfo}></i> */}
                                    <img
                                        src={setting}
                                        alt="setting"
                                        style={{ height: '2rem', cursor: 'pointer' }}
                                        onClick={pageService.goToEditInfo}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="row align-items-center">
                                <div className="col-auto">
                                    <div
                                        className="rounded-circle bg-light border d-flex align-items-center justify-content-center"
                                        style={{ width: '4rem', height: '4rem' }}
                                    >
                                        <i className="fa-solid fa-user fs-3 text-muted"></i>
                                    </div>
                                </div>
                                <div className="col">
                                    <h5 className="card-title mb-1">환영합니다!</h5>
                                    <p className="card-text text-muted mb-0">
                                        로그인하여 개인화된 서비스를 이용해보세요.
                                    </p>
                                </div>
                                <div className="col-auto">
                                    <button className="btn btn-primary btn-sm">
                                        로그인
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <TodayStatus/>

                <QuickActionCards/>

                

                <BottomNavigation/>

                <Modal show={showVideoModal} onHide={() => setShowVideoModal(false)} centered>
                    <Modal.Body style={{ padding: 0, backgroundColor: 'black' }}>
                        <video
                            src={luckyFlogVideo}
                            width="100%"
                            autoPlay
                            muted
                            onEnded={handleVideoEnd}
                            playsInline
                            style={{ display: 'block' }}
                        />
                    </Modal.Body>
                </Modal>

                <Modal show={showFortuneModal} onHide={handleCloseFortuneModal} centered className="fortune-modal">
                    <Modal.Body style={{ position: 'relative', paddingBottom: '60px', minHeight: '220px' }}>
                        <div className="speech-bubble">
                            {startTyping ? typedFortune : "Flog를 눌러서 오늘의 운세를 들어봐!"}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', position: 'absolute', bottom: '16px', left: 0, right: 0, padding: '0 32px' }}>
                            {/* 나가기 버튼 (좌측) */}
                            <img
                                src={exitImg}
                                alt="나가기"
                                onClick={handleCloseFortuneModal}
                                className="fortune-exit-btn"
                                style={{
                                    cursor: 'pointer',
                                    zIndex: 30
                                }}
                            />
                            {/* LuckyFlog (우측) */}
                            <img 
                                src={luckyFlog} 
                                alt="Lucky Flog" 
                                className="fortune-flog" 
                                style={{ margin: 0, cursor: 'pointer' }} 
                                onClick={handleFortuneFlogClick}
                            />
                        </div>
                    </Modal.Body>
                </Modal>
                
            </div>
        </>
    )
}
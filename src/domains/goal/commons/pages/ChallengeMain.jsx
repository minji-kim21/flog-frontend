import { Link, useNavigate } from "react-router-dom";
import smilefrog from "../../../../assets/minismilefrog.png";
import BottomNavigation from "../../../../commons/components/BottomNavigation";
import TopNavigation from "../../../../commons/components/TopNavigation";
import ChallengeSearch from "../../challenge/components/ChallengeSearch";
import '../css/ChallengeMain.css';
import FloatingBtnMyChallenge from "../components/FloatingBtnMyChallenge";
import { useEffect, useRef, useState } from "react";
import useCommonChallenge from "../services/CommonChallenge";
import ChallengePopularSection from "../components/ChallengePopularSection";
import authIcon from "../../../../assets/c_auth.png";
import pointIcon from "../../../../assets/c_point.png";
import myGoalIcon from "../../../../assets/c_my_goal.png";
import goalIcon from "../../../../assets/c_goal.png";
import AlertModal from "../../../exercise/components/commons/AlertModal";
import useAuthGuard from "../../../exercise/service/authGuard";
import usePageService from "../../../../commons/service/pageService";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../../redux/authSlice";
import banner from "../../../../assets/bbb.png";

// 개선된 드래그 스크롤 Hook
const useDragScroll = () => {
    const scrollRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const dragStateRef = useRef({
        isDown: false,
        hasMoved: false,
        startX: 0,
        startY: 0,
        scrollLeft: 0,
        startTime: 0
    });

    useEffect(() => {
        const container = scrollRef.current;
        if (!container) return;

        const DRAG_THRESHOLD = 5; // 5px 이상 움직여야 드래그로 인식
        const CLICK_TIME_THRESHOLD = 200; // 200ms 이상 누르고 있으면 드래그 시작

        const handleMouseDown = (e) => {
            const dragState = dragStateRef.current;

            dragState.isDown = true;
            dragState.hasMoved = false;
            dragState.startX = e.pageX - container.offsetLeft;
            dragState.startY = e.pageY - container.offsetTop;
            dragState.scrollLeft = container.scrollLeft;
            dragState.startTime = Date.now();

            container.style.cursor = 'grabbing';
            container.style.userSelect = 'none';

            setIsDragging(false);

            // 일정 시간 후에도 움직이지 않았으면 드래그 모드로 전환
            setTimeout(() => {
                if (dragState.isDown && !dragState.hasMoved) {
                    container.style.cursor = 'grabbing';
                }
            }, CLICK_TIME_THRESHOLD);
        };

        const handleMouseMove = (e) => {
            const dragState = dragStateRef.current;

            if (!dragState.isDown) return;

            e.preventDefault();

            const currentX = e.pageX - container.offsetLeft;
            const currentY = e.pageY - container.offsetTop;

            const deltaX = Math.abs(currentX - dragState.startX);
            const deltaY = Math.abs(currentY - dragState.startY);

            // 드래그 임계점을 넘었는지 확인
            if (!dragState.hasMoved && (deltaX > DRAG_THRESHOLD || deltaY > DRAG_THRESHOLD)) {
                dragState.hasMoved = true;
                setIsDragging(true);
                container.style.cursor = 'grabbing';
            }

            // 실제 드래그가 시작된 경우에만 스크롤 적용
            if (dragState.hasMoved && deltaX > deltaY) {
                const walk = (currentX - dragState.startX) * 2;
                container.scrollLeft = dragState.scrollLeft - walk;
            }
        };

        const handleMouseUp = (e) => {
            const dragState = dragStateRef.current;
            const clickTime = Date.now() - dragState.startTime;

            // 빠른 클릭이고 거의 움직이지 않았다면 클릭으로 처리
            const isQuickClick = clickTime < CLICK_TIME_THRESHOLD && !dragState.hasMoved;

            dragState.isDown = false;
            container.style.cursor = 'grab';
            container.style.userSelect = 'auto';

            // 드래그 상태를 즉시 해제하지 않고 약간의 지연을 둠
            if (dragState.hasMoved) {
                setTimeout(() => {
                    setIsDragging(false);
                }, 50); // 50ms 후에 클릭 가능
            } else {
                setIsDragging(false);
            }
        };

        const handleMouseLeave = () => {
            const dragState = dragStateRef.current;

            dragState.isDown = false;
            container.style.cursor = 'grab';
            container.style.userSelect = 'auto';

            // 마우스가 영역을 벗어나면 드래그 상태 해제
            setTimeout(() => {
                setIsDragging(false);
            }, 50);
        };

        // 클릭 이벤트가 드래그로 오인되는 것을 방지
        const handleClick = (e) => {
            if (dragStateRef.current.hasMoved) {
                e.preventDefault();
                e.stopPropagation();
            }
        };

        container.addEventListener('mousedown', handleMouseDown);
        container.addEventListener('mousemove', handleMouseMove);
        container.addEventListener('mouseup', handleMouseUp);
        container.addEventListener('mouseleave', handleMouseLeave);
        container.addEventListener('click', handleClick, true);

        container.style.cursor = 'grab';

        return () => {
            container.removeEventListener('mousedown', handleMouseDown);
            container.removeEventListener('mousemove', handleMouseMove);
            container.removeEventListener('mouseup', handleMouseUp);
            container.removeEventListener('mouseleave', handleMouseLeave);
            container.removeEventListener('click', handleClick, true);
        };
    }, [scrollRef.current]);// ✅ 핵심: ref.current를 의존성 배열에 추가


    return { scrollRef, isDragging };
};

export default function ChallengeMain() {
    const navigate = useNavigate();
    

    // ChallengeMain.jsx에서
    const { getChallengePopular, toggleChallengeLike, getAuthCount } = useCommonChallenge();
    const [popularChallenges, setPopularChallenges] = useState([]);
    const [modal, setModal] = useState({ isOpen: false, title: '', message: '' });
    const pageService = usePageService();
    const dispatch = useDispatch();

    useAuthGuard();
    const [pendingAuthCount, setPendingAuthCount] = useState(0);

    const handleStatistics = () => {
        navigate('/goal/statistics');
    };

    useEffect(() => {
        const fetchPendingAuthCount = async () => {
            try {
                // 실제 API 호출로 대체하세요
                const response = await getAuthCount();
                console.log(response);
                setPendingAuthCount(response);

                // 현재는 테스트용 더미 데이터
                // const dummyCount = Math.floor(Math.random() * 5);
                // setPendingAuthCount(dummyCount);
            } catch (error) {
                console.error('인증 대기 개수 로딩 실패:', error);
                setPendingAuthCount(0);
            }
        };

        fetchPendingAuthCount();
    }, []);
    useEffect(() => {
        const fetchPopularChallenges = async () => {
            try {
                const raw = await getChallengePopular();
                const data = (raw || []).map(c => {
                    // liked(bool) 또는 'Y'/'N' 등 섞여 들어오는 걸 통일
                    const likedFlag =
                        c.isLiked !== undefined ? c.isLiked :
                            (c.liked !== undefined ? (c.liked ? 'Y' : 'N') : 'N');

                    return {
                        ...c,
                        isLiked: (typeof likedFlag === 'string')
                            ? likedFlag.trim().toUpperCase()
                            : (likedFlag ? 'Y' : 'N'),
                        heartCount: c.heartCount ?? 0,
                        // 이미지도 여기서 한번에 정규화 (선택)
                        mainImg: c.mainImg

                    };
                });

                setPopularChallenges(data);
            } catch (error) {
                console.error('인기 챌린지 로딩 실패:', error);
                if (error.response?.status === 401 || error.message === "로그인이 필요합니다.") {
                    setModal({
                        isOpen: true,
                        title: "인증 실패",
                        message: "세션이 만료되었거나 로그인이 필요합니다. 로그인 페이지로 이동합니다."
                        // message:
                        //     <>
                        //         <div>세션이 만료되었거나 로그인이 필요합니다.</div>
                        //         <div>로그인 페이지로 이동합니다.</div>
                        //     </>
                    });
                }
                // setPopularChallenges([]);
            }
        };
        fetchPopularChallenges();
    }, []);


    //  좋아요 상태 업데이트 함수
    const handleChallengeHeartUpdate = (challengeId, isLiked, heartCount) => {
        setPopularChallenges(prev =>
            prev.map(challenge =>
                challenge.id === challengeId
                    ? {
                        ...challenge,
                        isLiked: isLiked ? 'Y' : 'N',
                        heartCount: heartCount
                    }
                    : challenge
            )
        );
    };


    // 드래그 스크롤 hooks - 3개로 확장
    const { scrollRef: popularScrollRef, isDragging: isPopularDragging } = useDragScroll();
    const { scrollRef: interestScrollRef, isDragging: isInterestDragging } = useDragScroll();
    // const { scrollRef: directPopularScrollRef, isDragging: isDirectPopularDragging } = useDragScroll();
    const { scrollRef: directPopularScrollRef, isDragging: isDirectPopularDragging } = useDragScroll();

    const handleMyPageClick = () => {
        navigate("/goal/myPage");
    };

    const handleLeaderChallengeClick = () => {
        navigate("/goal/myChallenge");
    };

    const handleMyParticipationClick = () => {
        navigate("/goal/participation");
    };

    const handleChallengeListClick = () => {
        navigate("/goal/challengeList");
    };

    // 챌린지 카드 클릭 핸들러 (드래그 구분 처리)
    const handleChallengeClick = (challengeId, isDragging, event) => {
        // 드래그 중이거나 이벤트가 이미 처리되었으면 무시
        if (isDragging || event.defaultPrevented) {
            console.log('드래그 중이므로 클릭 무시');
            return;
        }

        console.log(`챌린지 ${challengeId} 상세 페이지로 이동`);

        // 약간의 지연을 두고 이동 (드래그 상태 확실히 체크)
        setTimeout(() => {
            if (!isDragging) {
                navigate(`/goal/challenge/detail/${challengeId}`);
            }
        }, 10);
    };



    // 챌린지 카드 렌더링 함수 (개선된 클릭 처리)
    const renderChallengeCard = (challenge, isDragging) => (
        <div
            key={challenge.id}
            className={`challenge-main-card ${isDragging ? 'dragging' : ''}`}
            onClick={(e) => handleChallengeClick(challenge.id, isDragging, e)}
            style={{
                cursor: isDragging ? 'grabbing' : 'pointer',
                pointerEvents: isDragging ? 'none' : 'auto' // 드래그 중엔 포인터 이벤트 차단
            }}
        >
            <img
                src={challenge.image}
                alt="챌린지 이미지"
                className="challenge-main-card-image"
                draggable={false}
            />
            <div className="challenge-main-card-content">
                <div className="challenge-main-card-badge">
                    {challenge.badges.map((badge, index) => (
                        <span
                            key={index}
                            className={`challenge-main-badge ${badge.includes('%') ? 'sale' : 'hot'}`}
                        >
                            {badge}
                        </span>
                    ))}
                </div>
                <div className="challenge-main-card-title">{challenge.title}</div>
                <div className="challenge-main-card-subtitle">{challenge.subtitle}</div>
                <div className="challenge-main-card-price">
                    {challenge.discountPrice && (
                        <span className="discount">{challenge.discountPrice}</span>
                    )}
                    <span className="final">{challenge.finalPrice}</span>
                </div>
                <div className="challenge-main-card-tags">
                    {challenge.tags.map((tag, index) => (
                        <span key={index} className="tag">{tag}</span>
                    ))}
                </div>
            </div>
        </div>
    );
    const handleCloseModal = () => {
        setModal({ isOpen: false, title: '', message: '' });
        dispatch(logoutAction());
        pageService.goToHome();
    }
    return (
        <>
            <div className="container">
                <TopNavigation />
                <BottomNavigation />
            </div>
            <AlertModal
                isOpen={modal.isOpen}
                onClose={handleCloseModal}
                title={modal.title}
                message={modal.message}
            />
            <div  onClick={handleChallengeListClick}>
            <ChallengeSearch />
            </div>
            <div className="row challenge-main-icons">
                <div className="col challenge-main-icon-item" onClick={handleMyParticipationClick} >
                    {/* <img>를 새로운 div로 감싸줍니다 */}
                    <div className="icon-container">
                        <img src={authIcon} alt="오늘의 인증" />
                        {/* 인증 대기 개수가 0보다 클 때만 배지 표시 */}
                        {pendingAuthCount > 0 && (
                            <div className="notification-badge">
                                {pendingAuthCount > 99 ? '99+' : pendingAuthCount}
                            </div>
                        )}
                    </div>
                    <p>오늘의 인증</p>
                </div>
                <div className="col challenge-main-icon-item" onClick={handleLeaderChallengeClick}>
                    <div className="icon-container">
                        <img src={myGoalIcon} alt="내 챌린지" />
                    </div>
                    <p>내 챌린지</p>
                </div>
                <div className="col challenge-main-icon-item " onClick={handleChallengeListClick}>
                    <div className="icon-container">
                        <img src={goalIcon} alt="전체 챌린지" />
                    </div>
                    <p>전체 챌린지</p>
                </div>
                <div className="col challenge-main-icon-item" onClick={handleMyPageClick}>
                    <div className="icon-container">
                        <img src={pointIcon} alt="포인트" />
                    </div>
                    <p>포인트</p>
                </div>
            </div>
            {/* <div className="challenge-main-banner mt-3">
                <img className="img-fluid" src={banner} alt="Challenge Banner" />
            </div>     */}
            {/* <div className="challenge-main-banner mt-4">
                <img className="img-fluid" src={banner} alt="Challenge Banner" />
            </div>             */}
            <div className="mt-4" style={{ paddingLeft: '1.4rem', fontSize: '1.1rem', fontWeight: 'bold', color: '#4d4c4c' }}>인기 챌린지</div>

            <div className="challenge-main-container mt-2">
                <ChallengePopularSection
                    popularChallenges={popularChallenges}
                    toggleChallengeLike={toggleChallengeLike}
                    onHeartUpdate={handleChallengeHeartUpdate}
                />

                {/* <FloatingBtnMyChallenge /> */}
            </div>
            <div className="challenge-main-banner" onClick={handleStatistics} style={{ marginTop: '3.2rem', marginBottom: '1rem',paddingBottom:"0.4rem" }}>
                <img className="img-fluid" src={banner} alt="Challenge Banner" />
            </div>
        </>
    );
}

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useMyParticipation from '../service/MyParticipation';
import '../css/MyParticipation.css';
import TopNavigation from '../../../../commons/components/TopNavigation';
import BottomNavigation from '../../../../commons/components/BottomNavigation';
import CommonGoalHeader from '../../commons/components/CommonGoalHeader';

export default function MyParticipation() {
    const navigate = useNavigate();
    const { getMyParticipations } = useMyParticipation();
    const [activeTab, setActiveTab] = useState('ongoing');
    const [ongoingChallenges, setOngoingChallenges] = useState([]);
    const [upcomingChallenges, setUpcomingChallenges] = useState([]);
    const [completedAuthCount, setCompletedAuthCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMyParticipations();
    }, []);

    const fetchMyParticipations = async () => {
        try {
            setLoading(true);
            const data = await getMyParticipations();

            // 데이터 정규화
            const ongoing = (data.ongoing || []).map(challenge => ({
                ...challenge,
                todayAuthCompleted: challenge.todayAuthCompleted || 'N',
                completedAuthDays: challenge.completedAuthDays || 0,
                totalRequiredDays: challenge.totalRequiredDays || 1,
                expectedRefundAmount: challenge.expectedRefundAmount || challenge.feePoint || 0
            }));

            const upcoming = (data.upcoming || []).map(challenge => ({
                ...challenge,
                todayAuthCompleted: 'N',
                completedAuthDays: 0,
                totalRequiredDays: challenge.totalRequiredDays || 1
            }));

            setOngoingChallenges(ongoing);
            setUpcomingChallenges(upcoming);
            setCompletedAuthCount(data.completedAuthCount || 0);
        } catch (error) {
            console.error('참여 챌린지 로딩 실패:', error);
            setOngoingChallenges([]);
            setUpcomingChallenges([]);
            setCompletedAuthCount(0);
        } finally {
            setLoading(false);
        }
    };

    const currentChallenges = activeTab === 'ongoing' ? ongoingChallenges : upcomingChallenges;
    const ongoingCount = ongoingChallenges.length;
    const upcomingCount = upcomingChallenges.length;

    // 완료된 챌린지와 미완료 챌린지 분리
    const completedChallenges = ongoingChallenges.filter(challenge => challenge.todayAuthCompleted === 'Y');
    const pendingChallenges = ongoingChallenges.filter(challenge => challenge.todayAuthCompleted === 'N');

    if (loading) {
        return (
            <div className="myparticipation-container" >
                <div className="myparticipation-loading">
                    <div className="myparticipation-loading-spinner"></div>
                    <div>로딩 중...</div>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="container px-0" >
                <CommonGoalHeader title="나의 참여" />
            </div>
            <div className="container">
                <BottomNavigation />
            </div>
            <div className="myparticipation-container" >
                {/* <div className="myparticipation-header">
                <h1 className="myparticipation-title">인증</h1>
                <div className="myparticipation-badge">{completedAuthCount}</div>
            </div> */}

                <div className="myparticipation-tabs">
                    <button
                        className={`myparticipation-tab ${activeTab === 'ongoing' ? 'active' : ''}`}
                        onClick={() => setActiveTab('ongoing')}
                    >
                        진행 중 ({ongoingCount})
                    </button>
                    <button
                        className={`myparticipation-tab ${activeTab === 'upcoming' ? 'active' : ''}`}
                        onClick={() => setActiveTab('upcoming')}
                    >
                        시작 전 ({upcomingCount})
                    </button>
                </div>

                <div className="myparticipation-content">
                    {activeTab === 'ongoing' && ongoingCount === 0 && (
                        <EmptyState
                            type="ongoing"
                            onExploreClick={() => navigate('/goal/challengeList')}
                        />
                    )}

                    {activeTab === 'upcoming' && upcomingCount === 0 && (
                        <EmptyState
                            type="upcoming"
                            onExploreClick={() => navigate('/goal/challengeList')}
                        />
                    )}

                    {activeTab === 'ongoing' && ongoingCount > 0 && (
                        <>
                            {/* 전체 인증현황 표시 */}
                            {/* <div className="myparticipation-overview">
                            <div className="myparticipation-overview-item">
                                <span className="myparticipation-overview-label">전체 인증현황</span>
                            </div>
                        </div> */}

                            {/* 오늘 인증해야 할 챌린지 섹션 */}
                            {pendingChallenges.length > 0 && (
                                <div className="myparticipation-section">
                                    {/* <h3 className="myparticipation-section-title">
                                        오늘 인증해야 할 챌린지
                                    </h3> */}
                                    <div style={{
                                        fontSize: "1rem",
                                        fontWeight: 700,
                                        color: "#3e3e3e",
                                        marginBottom: "0.8rem",
                                        paddingLeft: "0.4rem"
                                    }}>오늘 인증해야 할 챌린지</div>
                                    <div className="myparticipation-list">
                                        {pendingChallenges.map(challenge => (
                                            <ChallengeCard
                                                key={`pending-${challenge.id}`}
                                                challenge={challenge}
                                                isCompleted={false}
                                                navigate={navigate}
                                                onAuthComplete={fetchMyParticipations}
                                            />
                                        ))}
                                    </div>

                                </div>
                            )}
                            {pendingChallenges.length > 0 && completedChallenges.length !== 0 && (
                                <div className="myparticipation-challenge-divide" style={{ marginBottom: '20px' }} />
                            )}

                            {/* 인증완료 섹션 */}
                            {completedChallenges.length > 0 && (
                                <div className="myparticipation-section">
                                    <div style={{
                                        fontSize: "1rem",
                                        fontWeight: 700,
                                        color: "#3e3e3e",
                                        marginBottom: "0.5rem",
                                        paddingLeft: "0.4rem"
                                    }}>인증완료<span className="myparticipation-count">{completedChallenges.length}</span></div>
                                    <div className="myparticipation-list">
                                        {completedChallenges.map(challenge => (
                                            <ChallengeCard
                                                key={`completed-${challenge.id}`}
                                                challenge={challenge}
                                                isCompleted={true}
                                                navigate={navigate}
                                                onAuthComplete={fetchMyParticipations}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                            {completedChallenges.length > 0 && pendingChallenges.length !== 0 && (
                                <div className="myparticipation-challenge-divide"  />
                            )}


                        </>
                    )}

                    {activeTab === 'upcoming' && upcomingCount > 0 && (
                        <div className="myparticipation-section">
                            <div style={{
                                fontSize: "1rem",
                                fontWeight: 700,
                                color: "#3e3e3e",
                                marginBottom: "0.5rem",
                                paddingLeft: "0.4rem"
                            }}>진행 예정인 챌린지</div>
                            <div className="myparticipation-list">
                                {upcomingChallenges.map(challenge => (
                                    <ChallengeCard
                                        key={`upcoming-${challenge.id}`}
                                        challenge={challenge}
                                        isCompleted={false}
                                        isUpcoming={true}
                                        navigate={navigate}
                                        onAuthComplete={fetchMyParticipations}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

// 빈 상태 컴포넌트
const EmptyState = ({ type, onExploreClick }) => {
    const isOngoing = type === 'ongoing';

    return (
        <div className="myparticipation-empty" style={{ paddingBottom: "1.4rem" }}>
            <div className="myparticipation-empty-icon">😊</div>
            <div className="myparticipation-empty-text">
                {isOngoing
                    ? '오늘은\n인증할 챌린지가 없어요!\n맘 편히 쉬세요'
                    : '시작 예정인\n챌린지가 없어요.'}
            </div>
            <button
                className="myparticipation-explore-btn"
                onClick={onExploreClick}
            >
                챌린지 둘러보기
            </button>
        </div>
    );
};

// 챌린지 카드 컴포넌트
const ChallengeCard = ({ challenge, isCompleted, isUpcoming, navigate, onAuthComplete }) => {
    const [showAuthModal, setShowAuthModal] = useState(false);

    // 카드 클릭 시 페이지 이동
    const handleCardClick = () => {
        
        // navigate(`/goal/participation/detail/${challenge.id}`);
navigate(`/goal/participation/${challenge.id}/detail`);
    };

    // 인증하기 버튼 클릭 시 모달 표시
    const handleAuthClick = (e) => {
        e.stopPropagation(); // 카드 클릭 이벤트 방지
        if (!isCompleted && !isUpcoming) {
            setShowAuthModal(true);
        }
    };

    // 시작일까지 남은 일수 계산
    const getDaysUntilStart = () => {
        if (!challenge.startDate) return 0;

        const today = new Date();
        const startDate = new Date(challenge.startDate);
        const diffTime = startDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    // 인증 시간 포맷팅
    const formatAuthTime = (authMethod) => {
        if (!authMethod) return '00:00:00 ~ 23:59:59';
        if (authMethod) return '00:00:00 ~ 23:59:59';
        // 시간 범위가 포함된 경우 그대로 표시
        if (authMethod.includes('~') || authMethod.includes('-')) {
            return authMethod;
        }

        // 단순 텍스트인 경우 기본 시간 범위 표시
        return '00:00:00 ~ 23:59:59';
    };

    // 달성률 계산
    const getSuccessRate = () => {
        if (isUpcoming || challenge.totalRequiredDays === 0) return 0;
        return Math.round((challenge.completedAuthDays / challenge.totalRequiredDays) * 100);
    };

    return (
        <>
            <div className="myparticipation-card" onClick={handleCardClick}>
                <div className="myparticipation-card-header">
                    <img
                        src={challenge.mainImg}
                        alt={challenge.challengeTitle}
                        className="myparticipation-card-image"
                    />
                    <div className="myparticipation-card-info">
                        <h4 className="myparticipation-card-title">
                            {challenge.challengeTitle || '제목 없음'}
                        </h4>
                        {/* <p className="myparticipation-card-category">
                            {challenge.challengeCategory || '카테고리 없음'}
                        </p> */}
                        <p className="myparticipation-card-time">
                            인증시간: {formatAuthTime(challenge.authMethod)}
                        </p>
                    </div>
                    <div className="myparticipation-card-arrow">›</div>
                </div>

                <div className="myparticipation-card-stats">
                    <div className="myparticipation-stat">
                        <div className="myparticipation-stat-value">
                            {isUpcoming
                                ? `${Math.abs(getDaysUntilStart())}일 ${getDaysUntilStart() > 0 ? '후' : '전'}`
                                : `${getSuccessRate()}%`
                            }
                        </div>
                        <div className="myparticipation-stat-label">
                            {isUpcoming ? '시작일' : '예상 달성률'}
                        </div>
                    </div>
                    <div className="myparticipation-stat">
                        <div className="myparticipation-stat-value">
                            {isUpcoming
                                ? `${(challenge.feePoint || 1000).toLocaleString()}원`
                                : `${(challenge.expectedRefundAmount || challenge.feePoint || 5000).toLocaleString()}원`
                            }
                        </div>
                        <div className="myparticipation-stat-label">
                            {isUpcoming ? '예치금' : '예상 환급액'}
                        </div>
                    </div>
                </div>

                {!isUpcoming && (
                    <div className="myparticipation-card-action">
                        {isCompleted ? (
                            <div className="myparticipation-completed">✓ 인증완료</div>
                        ) : (
                            <button
                                className="myparticipation-auth-btn"
                                onClick={handleAuthClick}
                            >
                                인증하기
                            </button>
                        )}
                    </div>
                )}

                {isUpcoming && (
                    <div className="myparticipation-card-action">
                        <div className="myparticipation-upcoming">
                            챌린지 시작까지 D-{Math.abs(getDaysUntilStart())}
                        </div>
                    </div>
                )}
            </div>

            {/* 인증 모달 */}
            {showAuthModal && (
                <AuthModal
                    challenge={challenge}
                    onClose={() => setShowAuthModal(false)}
                    onComplete={onAuthComplete}
                />
            )}
        </>
    );
};

// 인증 모달 컴포넌트
const AuthModal = ({ challenge, onClose, onComplete }) => {
    const { submitAuth } = useMyParticipation();
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);

    // 이미지 파일 선택 처리
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // 파일 크기 체크 (10MB 제한)
        if (file.size > 10 * 1024 * 1024) {
            alert('이미지 크기는 10MB 이하여야 합니다.');
            e.target.value = '';
            return;
        }

        // 이미지 파일 형식 체크
        if (!file.type.startsWith('image/')) {
            alert('이미지 파일만 업로드 가능합니다.');
            e.target.value = '';
            return;
        }

        setSelectedImage(file);

        // 이미지 미리보기
        const reader = new FileReader();
        reader.onload = (e) => {
            setImagePreview(e.target.result);
        };
        reader.readAsDataURL(file);
    };

    // 인증 제출 처리
    const handleSubmit = async () => {
        if (!selectedImage) {
            alert('인증 사진을 선택해주세요.');
            return;
        }

        if (content.length > 200) {
            alert('인증 내용은 200자 이하로 입력해주세요.');
            return;
        }

        try {
            setLoading(true);
            const result = await submitAuth(challenge.id, selectedImage, content);

            if (result.success) {
                alert('인증이 완료되었습니다!');
                onClose();
                onComplete();
            } else {
                alert(result.message || '인증에 실패했습니다.');
            }
        } catch (error) {
            const errorMessage = error.message || '인증 중 오류가 발생했습니다.';
            alert(errorMessage);
            console.error('인증 실패:', error);
        } finally {
            setLoading(false);
        }
    };

    // 모달 외부 클릭 시 닫기
    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="myparticipation-modal-overlay" onClick={handleOverlayClick}>
            <div className="myparticipation-modal" onClick={(e) => e.stopPropagation()}>
                <div className="myparticipation-modal-header">
                    <h3>인증하기</h3>
                    <button
                        className="myparticipation-modal-close d-none"
                        onClick={onClose}
                        disabled={loading}
                    >
                        ×
                    </button>
                </div>

                <div className="myparticipation-modal-content">
                    <h4>{challenge.challengeTitle}</h4>

                    <div className="myparticipation-image-upload">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            id="auth-image"
                            disabled={loading}
                        />
                        <label htmlFor="auth-image" className="myparticipation-upload-btn">
                            {imagePreview ? (
                                <img
                                    src={imagePreview}
                                    alt="Preview"
                                    className="myparticipation-image-preview"
                                />
                            ) : (
                                <div className="myparticipation-upload-placeholder">
                                    <div className="myparticipation-upload-icon">📷</div>
                                    <div>사진을 선택하세요</div>
                                </div>
                            )}
                        </label>
                    </div>

                    <div className="myparticipation-textarea-wrapper">
                        <textarea
                            className="myparticipation-content-input"
                            placeholder="인증 내용을 입력하세요 (선택사항)"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows={3}
                            maxLength={200}
                            disabled={loading}
                        />
                        <div className="myparticipation-char-count">
                            {content.length}/200
                        </div>
                    </div>

                    <div className="myparticipation-modal-actions">
                        <button
                            className="myparticipation-cancel-btn"
                            onClick={onClose}
                            disabled={loading}
                        >
                            취소
                        </button>
                        <button
                            className="myparticipation-submit-btn"
                            onClick={handleSubmit}
                            disabled={loading || !selectedImage}
                        >
                            {loading ? '인증 중...' : '인증하기'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


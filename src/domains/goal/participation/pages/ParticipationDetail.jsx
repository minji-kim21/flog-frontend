import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useMyPartDetail from '../service/MyPartDetail';
import '../css/ParticipationDetail.css';
import '../css/MyParticipation.css';
import CommonGoalHeader from '../../commons/components/CommonGoalHeader';
import BottomNavigation from '../../../../commons/components/BottomNavigation';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function ParticipationDetail() {
    const { participationId } = useParams();
    const navigate = useNavigate();
    const { getParticipationDetail, getAuthHistory, getAuthStats, submitAuth } = useMyPartDetail();

    const [activeTab, setActiveTab] = useState('my');
    const [participationDetail, setParticipationDetail] = useState(null);
    const [authHistory, setAuthHistory] = useState([]);
    const [authStats, setAuthStats] = useState(null);
    const [allParticipants, setAllParticipants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 인증 모달 상태
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [photoModal, setPhotoModal] = useState({ isOpen: false, auth: null });

    const FEATURES = {
        PARTICIPANTS_TAB: false // true로 변경하면 기능 활성화
    };

    useEffect(() => {
        if (participationId) {
            fetchInitialData();
        }
    }, [participationId]);

    const handleMyChallenge = () => {
        // 한국 시간대 기준으로 오늘 날짜 문자열 생성 (YYYY-MM-DD)
        const todayKorea = new Intl.DateTimeFormat('ko-KR', {
            timeZone: 'Asia/Seoul',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).format(new Date()).replace(/\./g, '-').replace(/ /g, '');

        // 종료일 문자열 (YYYY-MM-DD 형식으로 변환)
        const endDateStr = participationDetail.endDate.split('T')[0]; // 'YYYY-MM-DD' 추출

        // 문자열 비교로 간단하게 처리
        if (todayKorea > endDateStr) {
            // 챌린지 완료 후 - 참여 상세 페이지로 이동
            navigate(`/goal/participation/detail/${participationId}`);
        } else {
            // 챌린지 진행 중 또는 시작 전 - 챌린지 상세 페이지로 이동
            navigate(`/goal/challenge/detail/${participationDetail.challengeId}`);
        }
    };

    const fetchInitialData = async () => {
        try {
            setLoading(true);
            setError(null);

            // 첫 번째 코드처럼 직접 participationId로 상세 정보 조회
            const [detailData, statsData, historyData] = await Promise.all([
                getParticipationDetail(participationId),
                getAuthStats(participationId),
                getAuthHistory(participationId)
            ]);
            console.log('API에서 받은 detailData:', detailData);
            console.log('detailData의 키들:', Object.keys(detailData));
            setParticipationDetail(detailData);
            setAuthStats(statsData);
            setAuthHistory(historyData || []);

            // 참가자 데이터 생성 (실제로는 별도 API 필요)
            generateMockParticipantsData(detailData);

        } catch (error) {
            console.error('초기 데이터 로딩 실패:', error);
            setError(error.message || '데이터를 불러오는 중 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    // 임시 참가자 데이터 생성 (실제로는 백엔드 API에서 가져와야 함)
    const generateMockParticipantsData = (challenge) => {
        const totalParticipants = challenge.currentParticipants || 173;

        // 달성률별 분포 생성
        const high = Math.floor(totalParticipants * 0.77); // 100% 달성자
        const medium = Math.floor(totalParticipants * 0.16); // 85% 이상
        const low = totalParticipants - high - medium; // 85% 미만

        setAllParticipants({
            total: totalParticipants,
            high: high,
            medium: medium,
            low: low,
            averageRate: 97.2,
            photos: authHistory.slice(0, 15) // 최근 15개 사진
        });
    };

    // 날짜 포맷팅 함수들
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return `${date.getMonth() + 1}.${date.getDate()}`;
    };

    const formatDateWithDay = (dateString) => {
        const date = new Date(dateString);
        const days = ['일', '월', '화', '수', '목', '금', '토'];
        return `${date.getFullYear()}.${date.getMonth() + 1}.${date.getDate()} (${days[date.getDay()]})`;
    };

    // 인증 시간 포맷팅
    const formatAuthTime = (authMethod) => {
        if (!authMethod) return '00:00~23:59';
        if (authMethod) return '00:00~23:59';
        if (authMethod.includes('~') || authMethod.includes('-')) {
            return authMethod;
        }
        return '07:00~19:00';
    };

    // 챌린지 기간 계산
    const getChallengeDuration = () => {
        if (!participationDetail) return '';

        const start = new Date(participationDetail.startDate);
        const end = new Date(participationDetail.endDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

        return `매일, ${diffDays}일 동안`;
    };

    // 캘린더 데이터 생성
    const generateCalendarData = () => {
        if (!participationDetail || !authHistory) return [];

        const start = new Date(participationDetail.startDate);
        const end = new Date(participationDetail.endDate);
        const today = new Date();

        const calendarData = [];
        const authMap = {};

        // 인증 기록을 날짜별로 매핑
        authHistory.forEach(auth => {
            const authDate = new Date(auth.checkDate).toDateString();
            authMap[authDate] = auth;
        });

        // 챌린지 기간의 각 날짜에 대해 상태 생성
        for (let date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
            const dateStr = date.toDateString();

            let status = 'pending';
            let auth = null;

            if (authMap[dateStr]) {
                status = 'success';
                auth = authMap[dateStr];
            } else if (date < today) {
                status = 'fail';
            }

            calendarData.push({
                date: formatDate(date),
                fullDate: new Date(date),
                status,
                auth
            });
        }

        return calendarData;
    };

    // Recharts 도넛 차트 데이터
    const chartData = [
        { name: '100%', value: allParticipants.high || 134, color: '#dc3545' },
        { name: '85% 이상', value: allParticipants.medium || 28, color: '#fd7e14' },
        { name: '85% 미만', value: allParticipants.low || 8, color: '#f8f9fa' }
    ];

    // 사진 모달 열기
    const openPhotoModal = (auth) => {
        setPhotoModal({ isOpen: true, auth });
    };

    // 사진 모달 닫기
    const closePhotoModal = () => {
        setPhotoModal({ isOpen: false, auth: null });
    };

    // 인증하기 버튼 클릭 시 모달 열기
    const handleAuthClick = () => {
        if (canAuthToday) {
            setShowAuthModal(true);
        }
    };

    if (loading) {
        return (
            <div className="participation-detail-container">
                <div className="participation-detail-loading">
                    <div className="participation-detail-spinner">로딩 중...</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="participation-detail-container">
                <div className="participation-detail-error">
                    <div>{error}</div>
                    <button onClick={fetchInitialData}>다시 시도</button>
                </div>
            </div>
        );
    }

    if (!participationDetail) {
        return (
            <div className="participation-detail-container">
                <div>참여 정보를 찾을 수 없습니다.</div>
            </div>
        );
    }

    const calendarData = generateCalendarData();
    const canAuthToday = participationDetail.challengeStatus === 'ONGOING' &&
        authStats && !authStats.todayCompleted;

    return (
        <>
            <div className="container px-0">
                <CommonGoalHeader title={participationDetail.challengeTitle} />
            </div>
            <div className="container">
                <BottomNavigation />
            </div>

            <div className="participation-detail-container" style={{ paddingTop: 0 }}>
                {/* 메인 이미지 헤더 */}
                <div className="participation-detail-main-header"
                    style={{ backgroundImage: `url(${participationDetail.mainImg})` }}>
                    <div className="participation-detail-header-overlay">
                        <div className="participation-detail-header-content">
                            <h1 className="participation-detail-main-title">
                                {participationDetail.challengeTitle}
                            </h1>
                            <div className="participation-detail-header-buttons" onClick={handleMyChallenge} >
                                <button className="participation-detail-detail-btn" >
                                    상세 페이지로  <i className="fa-solid fa-chevron-right text-small" style={{ color: '#484848' }}></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 챌린지 정보 */}
                <div className="participation-detail-challenge-info">
                    <div className="participation-detail-challenge-period">
                        📅 <span>{getChallengeDuration()}</span>
                    </div>
                    <div className="participation-detail-challenge-period">
                        📅 <span>{formatDateWithDay(participationDetail.startDate)} - {formatDateWithDay(participationDetail.endDate)}</span>
                    </div>
                    <div className="participation-detail-challenge-period">
                        <span>인증가능: 월,화,수,목,금,토,일 ({formatAuthTime(participationDetail.authMethod)})</span>
                    </div>
                    <div className="participation-detail-challenge-rules">
                        📷 <span>인증 방법 및 인증샷 예시</span>
                    </div>
                </div>

                {/* 탭 */}
                <div className="participation-detail-tabs">
                    <button
                        className={`participation-detail-tab ${activeTab === 'my' ? 'participation-detail-tab-active' : ''}`}
                        onClick={() => setActiveTab('my')}
                    >
                        나의 인증 현황
                    </button>
                    <button
                        className={`participation-detail-tab ${activeTab === 'participants' ? 'participation-detail-tab-active' : ''}`}
                        onClick={() => FEATURES.PARTICIPANTS_TAB ? setActiveTab('participants') : alert('준비 중인 기능입니다!')}
                    >
                        참가자 인증 현황
                    </button>
                </div>
                {/*  */}


                {/* 탭 콘텐츠 */}
                <div className="participation-detail-tab-content">
                    {activeTab === 'my' && (
                        <>

                            <div className="participation-detail-stats-grid">
                                <div className="participation-detail-stat-item">
                                    <div className="participation-detail-stat-label">달성률</div>
                                    <div className="participation-detail-stat-value participation-detail-stat-percentage">
                                        {authStats?.successRate || 0}%
                                    </div>
                                    <div className="participation-detail-progress-bar">
                                        <div
                                            className="participation-detail-progress-fill"
                                            style={{ width: `${authStats?.successRate || 0}%` }}
                                        ></div>
                                    </div>
                                </div>
                                <div className="participation-detail-stat-item">
                                    <div className="participation-detail-stat-label">예치금</div>
                                    <div className="participation-detail-stat-value participation-detail-stat-reward">
                                        {(participationDetail.expectedRefundAmount || participationDetail.feePoint || 0).toLocaleString()}원
                                    </div>
                                </div>
                            </div>


                            <div className="participation-detail-detailed-stats">
                                <div className="participation-detail-detailed-stat">
                                    <div className="participation-detail-detailed-stat-label">인증 성공</div>
                                    <div className="participation-detail-detailed-stat-value">
                                        {authStats?.completedAuthDays || 0}회
                                    </div>
                                </div>
                                <div className="participation-detail-detailed-stat">
                                    <div className="participation-detail-detailed-stat-label">인증 실패</div>
                                    <div className="participation-detail-detailed-stat-value">
                                        {Math.max(0, (authStats?.totalAuthDays || 0) - (authStats?.completedAuthDays || 0))}회
                                    </div>
                                </div>
                                <div className="participation-detail-detailed-stat">
                                    <div className="participation-detail-detailed-stat-label">경험치</div>
                                    <div className="participation-detail-detailed-stat-value">
                                        +{authStats?.completedAuthDays || 0}
                                    </div>
                                    <div className="participation-detail-bonus-text">
                                        재참가 보너스 +0
                                    </div>
                                </div>
                            </div>


                            <div className="participation-detail-calendar-section">
                                <div className="participation-detail-calendar-grid">
                                    {calendarData.map((day, index) => (
                                        <div
                                            key={index}
                                            className={`participation-detail-calendar-day participation-detail-calendar-${day.status}`}
                                        >
                                            <div className="participation-detail-calendar-day-number">{index + 1}</div>
                                            <div className="participation-detail-calendar-day-date">{day.date}</div>
                                            <div className="participation-detail-calendar-day-status">
                                                {day.status === 'success' ? '성공' :
                                                    day.status === 'fail' ? '실패' : '-'}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>


                            <div className="participation-detail-participants-photos-title">
                                최근 참가자 인증 사진
                            </div>

                            {authHistory.length > 0 ? (
                                <div className="participation-detail-photo-grid">
                                    {authHistory.slice(0, 12).map((auth, index) => (
                                        <div key={auth.id} className="participation-detail-photo-item">
                                            <div className="participation-detail-photo-wrapper">
                                                <img
                                                    src={auth.img}
                                                    alt={`인증 사진 ${index + 1}`}
                                                    onClick={() => openPhotoModal(auth)}
                                                />
                                                <div className="participation-detail-photo-date">
                                                    {formatDate(auth.checkDate)}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="participation-detail-no-photos">
                                    <div className="participation-detail-no-photos-message">
                                        아직 인증이 없습니다
                                    </div>
                                    <div className="participation-detail-no-photos-sub">
                                        첫 번째 인증을 시작해보세요!
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    {activeTab === 'participants' && (
                        <>

                            <div className="participation-detail-participants-stats">
                                <div className="participation-detail-participants-overview">
                                    <div className="participation-detail-participants-count">
                                        <div className="participation-detail-participants-label">총 참가자 수</div>
                                        <div className="participation-detail-participants-number">{allParticipants.total}명</div>
                                    </div>
                                    <div className="participation-detail-participants-average">
                                        <div className="participation-detail-participants-label">평균 예상 달성률</div>
                                        <div className="participation-detail-participants-number">{allParticipants.averageRate}%</div>
                                    </div>
                                </div>


                                <div className="participation-detail-chart-and-distribution">

                                    <div className="participation-detail-chart-section">
                                        <div className="participation-detail-chart-container">
                                            <ResponsiveContainer width={100} height={100}>
                                                <PieChart>
                                                    <Pie
                                                        data={chartData}
                                                        cx="50%"
                                                        cy="50%"
                                                        innerRadius={25}
                                                        outerRadius={50}
                                                        dataKey="value"
                                                        startAngle={90}
                                                        endAngle={450}
                                                    >
                                                        {chartData.map((entry, index) => (
                                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                                        ))}
                                                    </Pie>
                                                </PieChart>
                                            </ResponsiveContainer>
                                            <div className="participation-detail-chart-center-text">
                                                참가자<br />분포
                                            </div>
                                        </div>
                                    </div>

                                    {/* 참가자 분포 */}
                                    <div className="participation-detail-distribution-list">
                                        <div className="participation-detail-distribution-item">
                                            <div className="participation-detail-distribution-row">
                                                <div className="participation-detail-distribution-color participation-detail-color-red"></div>
                                                <div className="participation-detail-distribution-info">
                                                    <div className="participation-detail-distribution-label">100%</div>
                                                    <div className="participation-detail-distribution-count">{allParticipants.high}명</div>
                                                </div>
                                            </div>
                                            <div className="participation-detail-distribution-detail">전액환급 + 상금</div>
                                        </div>
                                        <div className="participation-detail-distribution-item">
                                            <div className="participation-detail-distribution-row">
                                                <div className="participation-detail-distribution-color participation-detail-color-orange"></div>
                                                <div className="participation-detail-distribution-info">
                                                    <div className="participation-detail-distribution-label">85% 이상</div>
                                                    <div className="participation-detail-distribution-count">{allParticipants.medium}명</div>
                                                </div>
                                            </div>
                                            <div className="participation-detail-distribution-detail">전액환급</div>
                                        </div>
                                        <div className="participation-detail-distribution-item">
                                            <div className="participation-detail-distribution-row">
                                                <div className="participation-detail-distribution-color participation-detail-color-light"></div>
                                                <div className="participation-detail-distribution-info">
                                                    <div className="participation-detail-distribution-label">85% 미만</div>
                                                    <div className="participation-detail-distribution-count">{allParticipants.low}명</div>
                                                </div>
                                            </div>
                                            <div className="participation-detail-distribution-detail">달성률만큼 환급</div>
                                        </div>
                                    </div>
                                </div>


                                <div className="participation-detail-pass-card-section">
                                    <div className="participation-detail-pass-card-item">
                                        <div className="participation-detail-pass-icon">🟣</div>
                                        <div className="participation-detail-pass-label">인증패스</div>
                                        <div className="participation-detail-pass-count">0명</div>
                                        <div className="participation-detail-pass-detail">상금 자격 없음</div>
                                    </div>
                                    <div className="participation-detail-pass-card-item">
                                        <div className="participation-detail-pass-icon">⚫</div>
                                        <div className="participation-detail-pass-label">레드카드</div>
                                        <div className="participation-detail-pass-count">3명</div>
                                        <div className="participation-detail-pass-detail">상금 자격 없음</div>
                                    </div>
                                </div>
                            </div>


                            <div className="participation-detail-participants-photos">
                                <div className="participation-detail-participants-photos-title">
                                    최근 참가자 인증 사진
                                </div>
                                <div className="participation-detail-photos-grid">
                                    {authHistory.slice(0, 15).map((auth, index) => (
                                        <div key={auth.id} className="participation-detail-participant-photo">
                                            <img
                                                src={auth.img}
                                                alt={`참가자 인증 ${index + 1}`}
                                                onClick={() => openPhotoModal(auth)}
                                            />
                                            <div className="participation-detail-participant-date">
                                                {formatDate(auth.checkDate)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* 하단 버튼 */}
                {canAuthToday && (
                    <div className="participation-detail-certification-input">
                        <button
                            className="participation-detail-certification-btn"
                            onClick={handleAuthClick}
                        >
                            인증하기
                        </button>
                    </div>
                )}

                {authStats?.todayCompleted && (
                    <div className="participation-detail-certification-input">
                        <div className="participation-detail-completed-btn">
                            ✓ 오늘 인증 완료
                        </div>
                    </div>
                )}

                {participationDetail.challengeStatus !== 'ONGOING' && (
                    <div className="participation-detail-certification-input">
                        <div className="participation-detail-status-btn">
                            {participationDetail.challengeStatus === 'UPCOMING' ? '챌린지 시작 전' : '챌린지 완료'}
                        </div>
                    </div>
                )}
            </div>

            {/* 인증 사진 모달 */}
            {photoModal.isOpen && (
                <div className="participation-detail-photo-modal" onClick={closePhotoModal}>
                    <div className="participation-detail-modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="participation-detail-modal-header">
                            <button className="participation-detail-modal-close" onClick={closePhotoModal}>
                                ×
                            </button>
                            <div className="participation-detail-modal-date">
                                {formatDateWithDay(photoModal.auth.checkDate)}
                            </div>
                            <div className="participation-detail-modal-status">
                                인증 완료
                            </div>
                        </div>

                        <div className="participation-detail-modal-image">
                            <img src={photoModal.auth.img} alt="인증 사진" />
                        </div>

                        <div className="participation-detail-modal-content-section">
                            <div className="participation-detail-modal-content-title">인증 내용</div>
                            <div className="participation-detail-modal-content-text">
                                {photoModal.auth.content || "오늘도 목표를 달성했습니다! 꾸준히 실천하고 있어요."}
                            </div>
                        </div>

                        <div className="participation-detail-modal-time">
                            인증 시간: {new Date(photoModal.auth.checkDate).toLocaleTimeString('ko-KR', {
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* 인증하기 모달 */}
            {showAuthModal && (
                <AuthModal
                    challenge={participationDetail}
                    onClose={() => setShowAuthModal(false)}
                    onComplete={fetchInitialData}
                    submitAuth={submitAuth}
                    participationId={participationId}
                />
            )}
        </>
    );
}

// 인증 모달 컴포넌트 - 두 번째 코드의 스타일과 동일하게 구현
const AuthModal = ({ challenge, onClose, onComplete, submitAuth, participationId }) => {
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
            const result = await submitAuth(participationId, selectedImage, content);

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
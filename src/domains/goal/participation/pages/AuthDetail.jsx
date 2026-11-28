import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import '../css/AuthDetail.css';
import CommonGoalHeader from '../../commons/components/CommonGoalHeader';
import BottomNavigation from '../../../../commons/components/BottomNavigation';
import useMyPartDetail from '../service/MyPartDetail';

export default function AuthDetail() {
    const { participationId } = useParams();
    const navigate = useNavigate();
    const { getParticipationDetail, getAuthHistory, getAuthStats, submitAuth } = useMyPartDetail();
    
    const [participationDetail, setParticipationDetail] = useState(null);
    const [authHistory, setAuthHistory] = useState([]);
    const [authStats, setAuthStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (participationId) {
            fetchInitialData();
        }
    }, [participationId]);

    const fetchInitialData = async () => {
        try {
            setLoading(true);
            setError(null);
            
            // 참여 상세 정보, 인증 통계, 인증 히스토리 조회
            const [detailData, statsData, historyData] = await Promise.all([
                getParticipationDetail(participationId),
                getAuthStats(participationId),
                getAuthHistory(participationId)
            ]);
            
            setParticipationDetail(detailData);
            setAuthStats(statsData);
            setAuthHistory(historyData || []);
            
        } catch (error) {
            console.error('초기 데이터 로딩 실패:', error);
            setError(error.message || '데이터를 불러오는 중 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const handleAuthSubmit = async () => {
        setShowAuthModal(true);
    };

    const handleAuthComplete = async () => {
        setShowAuthModal(false);
        // 인증 완료 후 데이터 새로고침
        await fetchInitialData();
    };

    // 날짜 포맷팅
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatTime = (dateTimeString) => {
        const date = new Date(dateTimeString);
        return date.toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // 인증 시간 포맷팅
    const formatAuthTime = (authMethod) => {
        if (!authMethod) return '00:00:00 ~ 23:59:59';
        if (authMethod) return '00:00:00 ~ 23:59:59';
        if (authMethod.includes('~') || authMethod.includes('-')) {
            return authMethod;
        }
        return '00:00:00 ~ 23:59:59';
    };

    if (loading) {
        return (
            <div className="auth-detail-container">
                <div className="auth-detail-loading">
                    <div className="auth-detail-loading-spinner"></div>
                    <div>로딩 중...</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="auth-detail-container">
                <div className="auth-detail-error">
                    <div className="auth-detail-error-icon">⚠️</div>
                    <div className="auth-detail-error-text">{error}</div>
                    <button 
                        className="auth-detail-retry-btn"
                        onClick={fetchInitialData}
                    >
                        다시 시도
                    </button>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="container px-0">
                <CommonGoalHeader title="인증 상세" />
            </div>
            <div className="container">
                <BottomNavigation />
            </div>
            
            <div className="auth-detail-container">
                {/* 챌린지 정보 헤더 */}
                {participationDetail && (
                    <div className="auth-detail-header">
                        <img 
                            src={participationDetail.mainImg} 
                            alt={participationDetail.challengeTitle}
                            className="auth-detail-challenge-image"
                        />
                        <div className="auth-detail-challenge-info">
                            <h2 className="auth-detail-challenge-title">{participationDetail.challengeTitle}</h2>
                            <p className="auth-detail-challenge-category">{participationDetail.challengeCategory}</p>
                            <p className="auth-detail-auth-time">
                                인증시간: {formatAuthTime(participationDetail.authMethod)}
                            </p>
                        </div>
                    </div>
                )}

                {/* 인증 통계 */}
                {authStats && (
                    <div className="auth-detail-stats">
                        <div className="auth-detail-stat-item">
                            <div className="auth-detail-stat-value">{authStats.completedAuthDays || 0}</div>
                            <div className="auth-detail-stat-label">완료 인증</div>
                        </div>
                        <div className="auth-detail-stat-item">
                            <div className="auth-detail-stat-value">{authStats.totalAuthDays || 0}</div>
                            <div className="auth-detail-stat-label">전체 인증</div>
                        </div>
                        <div className="auth-detail-stat-item">
                            <div className="auth-detail-stat-value">{authStats.successRate || 0}%</div>
                            <div className="auth-detail-stat-label">달성률</div>
                        </div>
                    </div>
                )}

                {/* 챌린지 상태에 따른 인증 버튼/상태 표시 */}
                {participationDetail && participationDetail.challengeStatus === 'ONGOING' && (
                    <>
                        {/* 오늘 인증하기 버튼 */}
                        {authStats && !authStats.todayCompleted && (
                            <div className="auth-detail-today-auth">
                                <button 
                                    className="auth-detail-auth-btn"
                                    onClick={handleAuthSubmit}
                                >
                                    오늘 인증하기
                                </button>
                            </div>
                        )}

                        {/* 오늘 인증 완료 표시 */}
                        {authStats && authStats.todayCompleted && (
                            <div className="auth-detail-today-completed">
                                <div className="auth-detail-completed-icon">✓</div>
                                <div className="auth-detail-completed-text">오늘 인증 완료!</div>
                            </div>
                        )}
                    </>
                )}

                {/* 시작 전 챌린지 상태 */}
                {participationDetail && participationDetail.challengeStatus === 'UPCOMING' && (
                    <div className="auth-detail-upcoming">
                        <div className="auth-detail-upcoming-icon">⏰</div>
                        <div className="auth-detail-upcoming-text">
                            챌린지가 곧 시작됩니다!
                            <br />
                            시작일: {formatDate(participationDetail.startDate)}
                        </div>
                    </div>
                )}

                {/* 완료된 챌린지 상태 */}
                {participationDetail && participationDetail.challengeStatus === 'COMPLETED' && (
                    <div className="auth-detail-completed">
                        <div className="auth-detail-completed-icon">🎉</div>
                        <div className="auth-detail-completed-text">
                            챌린지가 완료되었습니다!
                            <br />
                            최종 달성률: {authStats?.successRate || 0}%
                        </div>
                    </div>
                )}

                {/* 인증 히스토리 */}
                <div className="auth-detail-history">
                    <h3 className="auth-detail-section-title">인증 기록</h3>
                    
                    {authHistory.length === 0 ? (
                        <div className="auth-detail-empty">
                            <div className="auth-detail-empty-icon">📸</div>
                            <div className="auth-detail-empty-text">
                                인증 기록이 없습니다

                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="auth-detail-history-list">
                                {authHistory.map((auth) => (
                                    <div key={auth.id} className="auth-detail-history-item">
                                        <div className="auth-detail-history-date">
                                            <div className="auth-detail-date">
                                                {formatDate(auth.checkDate)}
                                            </div>
                                            <div className="auth-detail-time">
                                                {formatTime(auth.checkedAt)}
                                            </div>
                                        </div>
                                        
                                        <div className="auth-detail-history-content">
                                            {auth.img && (
                                                <img 
                                                    src={auth.img} 
                                                    alt="인증 사진"
                                                    className="auth-detail-history-image"
                                                    // onClick={() => window.open(auth.img, '_blank')}
                                                />
                                            )}
                                            {auth.content && (
                                                <div className="auth-detail-history-text">
                                                    {auth.content}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* 인증 모달 */}
            {showAuthModal && (
                <AuthModal
                    participationId={participationId}
                    challengeTitle={participationDetail?.challengeTitle}
                    onClose={() => setShowAuthModal(false)}
                    onComplete={handleAuthComplete}
                />
            )}
        </>
    );
}

// 인증 모달 컴포넌트
const AuthModal = ({ participationId, challengeTitle, onClose, onComplete }) => {
    const { submitAuth } = useMyPartDetail();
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
        <div className="auth-detail-modal-overlay" onClick={handleOverlayClick}>
            <div className="auth-detail-modal" onClick={(e) => e.stopPropagation()}>
                <div className="auth-detail-modal-header">
                    <h3>인증하기</h3>
                    <button
                        className="auth-detail-modal-close"
                        onClick={onClose}
                        disabled={loading}
                    >
                        ×
                    </button>
                </div>

                <div className="auth-detail-modal-content">
                    {challengeTitle && <h4>{challengeTitle}</h4>}

                    <div className="auth-detail-image-upload">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            id="auth-image"
                            disabled={loading}
                        />
                        <label htmlFor="auth-image" className="auth-detail-upload-btn">
                            {imagePreview ? (
                                <img
                                    src={imagePreview}
                                    alt="Preview"
                                    className="auth-detail-image-preview"
                                />
                            ) : (
                                <div className="auth-detail-upload-placeholder">
                                    <div className="auth-detail-upload-icon">📷</div>
                                    <div>사진을 선택하세요</div>
                                </div>
                            )}
                        </label>
                    </div>

                    <div className="auth-detail-textarea-wrapper">
                        <textarea
                            className="auth-detail-content-input"
                            placeholder="인증 내용을 입력하세요 (선택사항)"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows={3}
                            maxLength={200}
                            disabled={loading}
                        />
                        <div className="auth-detail-char-count">
                            {content.length}/200
                        </div>
                    </div>

                    <div className="auth-detail-modal-actions">
                        <button
                            className="auth-detail-cancel-btn"
                            onClick={onClose}
                            disabled={loading}
                        >
                            취소
                        </button>
                        <button
                            className="auth-detail-submit-btn"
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
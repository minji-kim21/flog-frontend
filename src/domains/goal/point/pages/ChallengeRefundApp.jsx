import React, { useState } from 'react';
import { ChevronLeft, CheckCircle, Clock, CreditCard, Wallet, AlertCircle, Award, Calendar } from 'lucide-react';
import "../css/ChallengeRefundApp.css";
import CommonGoalHeader from '../../commons/components/CommonGoalHeader';
import "../../commons/css/CommonGoalHeader.css";
import BottomNavigation from '../../../../commons/components/BottomNavigation';
import { useChallengeDetail, useChallengeMain, useRefundProcess } from '../service/ChallengeRefund';

const ChallengeRefundApp = () => {
    const [currentView, setCurrentView] = useState('main');
    const [selectedChallenge, setSelectedChallenge] = useState(null);
    const [selectedChallengeId, setSelectedChallengeId] = useState(null);
    const [showRefundModal, setShowRefundModal] = useState(false);
    const [refundResult, setRefundResult] = useState(null);

    const { mainData, loading: mainLoading, error: mainError, refetch: refetchMain } = useChallengeMain();
    const { challengeDetail, loading: detailLoading, error: detailError } = useChallengeDetail(selectedChallengeId);
    const { processRefund, loading: refundLoading, error: refundError, clearError } = useRefundProcess();

    // 더미 데이터에 refundStatus 추가
    const challenges = [
        {
            id: 1,
            title: '30일 운동 챌린지',
            deposit: 50000,
            status: 'completed',
            completionRate: 100,
            refundAmount: 50000,
            refundStatus: 'completed', // 환급 완료
            endDate: '2024-08-25',
            participants: 245
        },
        {
            id: 2,
            title: '금연 21일 챌린지',
            deposit: 100000,
            status: 'completed',
            completionRate: 95,
            refundAmount: 95000,
            refundStatus: 'pending', // 환급 신청 가능
            endDate: '2024-08-20',
            participants: 89
        },
        {
            id: 3,
            title: '독서 습관 만들기',
            deposit: 30000,
            status: 'in_progress',
            completionRate: 78,
            estimatedRefund: 23400,
            refundStatus: 'not_eligible', // 진행중이라 환급 불가
            endDate: '2024-09-10',
            participants: 156
        },
        {
            id: 4,
            title: '일찍 잠자리 챌린지',
            deposit: 20000,
            status: 'completed',
            completionRate: 67,
            refundAmount: 13400,
            refundStatus: 'completed', // 환급 완료
            endDate: '2024-08-15',
            participants: 203
        }
    ];

    const getStatusClass = (status) => {
        switch (status) {
            case 'completed': return 'goal-refund-status-completed';
            case 'in_progress': return 'goal-refund-status-progress';
            default: return '';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'completed': return '완료';
            case 'in_progress': return '진행중';
            default: return '알 수 없음';
        }
    };

    const getProgressClass = (rate) => {
        if (rate >= 80) return 'goal-refund-progress-green';
        if (rate >= 50) return 'goal-refund-progress-yellow';
        return 'goal-refund-progress-red';
    };

    // 환급 신청 처리
    const handleRefundRequest = async () => {
        const result = await processRefund(selectedChallengeId);

        if (result.success) {
            setRefundResult(result.data);
            setShowRefundModal(true);
            // 메인 데이터 다시 로드
            refetchMain();
        } else {
            alert(result.error);
        }
    };

    // 로딩 화면
    const LoadingView = ({ message = "로딩 중..." }) => (
        <div className="goal-refund-container">
            <div className="goal-refund-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div>{message}</div>
            </div>
        </div>
    );

    const ErrorView = ({ error, onRetry }) => (
        <div className="goal-refund-container">
            <div className="goal-refund-page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <p style={{ color: '#ef4444', marginBottom: '16px' }}>{error}</p>
                    {onRetry && (
                        <button
                            onClick={onRetry}
                            style={{ padding: '8px 16px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '8px' }}
                        >
                            다시 시도
                        </button>
                    )}
                </div>
            </div>
        </div>
    );

    const MainView = () => (
        <>
            <div className="container" >
                <BottomNavigation />
            </div>
            <div className="goal-refund-container">
                <CommonGoalHeader title="나의 참여" />
                <div className="goal-refund-page">

                    {/* Summary Card */}
                    <div className="goal-refund-summary-card">
                        <div className="goal-refund-summary-header">
                            <div>
                                <p className="goal-refund-summary-label">총 예치금</p>
                                <p className="goal-refund-summary-amount">{mainData.totalDeposit.toLocaleString()}원</p>
                            </div>
                            <Wallet size={32} color="rgba(219, 234, 254, 0.7)" />
                        </div>
                        <div className="goal-refund-summary-stats">
                            <div>
                                <p className="goal-refund-summary-stat-label">환급 가능</p>
                                <p className="goal-refund-summary-stat-value">{mainData.refundableAmount.toLocaleString()}원</p>
                            </div>
                            <div>
                                <p className="goal-refund-summary-stat-label">진행중</p>
                                <p className="goal-refund-summary-stat-value">{mainData.inProgressAmount.toLocaleString()}원</p>
                            </div>
                            <div>
                                <p className="goal-refund-summary-stat-label">누적환급액</p>
                                <p className="goal-refund-summary-stat-value">{mainData.alreadyRefunded.toLocaleString()}원</p>
                            </div>
                        </div>
                    </div>

                    {/* Challenge List */}
                    <div className="goal-refund-challenge-list">
                        <h2 className="goal-refund-section-title">나의 챌린지</h2>

                        {mainData.challenges.map((challenge) => (
                            <div
                                key={challenge.id}
                                className="goal-refund-challenge-card"
                                onClick={() => {
                                    setSelectedChallengeId(challenge.id);
                                    setCurrentView('detail');
                                }}
                            >
                                <div className="goal-refund-challenge-header">
                                    <div className="goal-refund-challenge-info">
                                        <h3 className="goal-refund-challenge-title">{challenge.title}</h3>
                                        <p className="goal-refund-challenge-participants">{challenge.participants}명 참여</p>
                                    </div>
                                    <div className={`goal-refund-status-badge ${getStatusClass(challenge.status)}`}>
                                        {getStatusText(challenge.status)}
                                    </div>
                                </div>

                                <div className="goal-refund-challenge-footer">
                                    <div>
                                        <p className="goal-refund-challenge-details goal-refund-challenge-detail-item">
                                            예치금: {challenge.deposit.toLocaleString()}원
                                        </p>
                                        <p className="goal-refund-challenge-details">달성률: {challenge.completionRate}%</p>
                                    </div>
                                    <div className="goal-refund-refund-amount">
                                        {challenge.status === 'completed' && (
                                            <p className="goal-refund-amount-completed">
                                                +{challenge.refundAmount.toLocaleString()}원
                                            </p>
                                        )}
                                        {challenge.status === 'in_progress' && (
                                            <p className="goal-refund-amount-progress">
                                                예상 +{challenge.estimatedRefund.toLocaleString()}원
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );

    const DetailView = () => (
        <>
            <div className="container ">
                <BottomNavigation />
            </div>
            <div className="goal-refund-container">
                <div className="common-goal-detailPhoto-wrapper">
                    <div className="common-goal-detailPhoto-header">
                        <button
                            type="button"
                            className="common-goal-detailPhoto-back-btn"
                            onClick={() => setCurrentView('main')}
                        >
                            <i className="fa-solid fa-chevron-left text-small me-2" style={{ color: '#484848' }}></i>
                        </button>
                        <span className="common-goal-offcanvas-title text-small">챌린지 상세</span>
                    </div>
                </div>
                <div className="goal-refund-page">

                    {/* Challenge Info */}
                    <div className="goal-refund-detail-card">
                        <div className="goal-refund-detail-header">
                            <h2 className="goal-refund-detail-title">{challengeDetail.title}</h2>
                            <div className={`goal-refund-status-badge ${getStatusClass(challengeDetail.status)}`}>
                                {getStatusText(challengeDetail.status)}
                            </div>
                        </div>
                        
                        <div className="goal-refund-detail-grid">
                            <div className="goal-refund-detail-grid-item">
                                <Calendar size={24} color="#6b7280" className="goal-refund-grid-icon" />
                                <p className="goal-refund-grid-label">종료일</p>
                                <p className="goal-refund-grid-value">{challengeDetail.endDate}</p>
                            </div>
                            <div className="goal-refund-detail-grid-item">
                                <Award size={24} color="#6b7280" className="goal-refund-grid-icon" />
                                <p className="goal-refund-grid-label">달성률</p>
                                <p className="goal-refund-grid-value">{challengeDetail.completionRate}%</p>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="goal-refund-progress-container">
                            <div className="goal-refund-progress-header">
                                <span className="goal-refund-progress-label">진행 상황</span>
                                <span className="goal-refund-progress-percent">{challengeDetail.completionRate}%</span>
                            </div>
                            <div className="goal-refund-progress-bar">
                                <div 
                                    className={`goal-refund-progress-fill ${getProgressClass(challengeDetail.completionRate)}`}
                                    style={{width: `${challengeDetail.completionRate}%`}}
                                ></div>
                            </div>
                        </div>
                    </div>

                    {/* Refund Info */}
                    <div className="goal-refund-info-card">
                        <h3 className="goal-refund-info-title">예치금 정보</h3>
                        
                        <div>
                            <div className="goal-refund-info-row">
                                <span className="goal-refund-info-label">원본 예치금</span>
                                <span className="goal-refund-info-value">{challengeDetail.deposit.toLocaleString()}원</span>
                            </div>
                            
                            {challengeDetail.status === 'completed' && (
                                <>
                                    <div className="goal-refund-info-row">
                                        <span className="goal-refund-info-label">달성률 적용</span>
                                        <span className="goal-refund-info-value-green">{challengeDetail.completionRate}%</span>
                                    </div>
                                    <div className="goal-refund-info-border">
                                        <div className="goal-refund-info-row">
                                            <span className="goal-refund-final-label">환급 예정 금액</span>
                                            <span className="goal-refund-final-amount-green">
                                                +{challengeDetail.refundAmount.toLocaleString()}원
                                            </span>
                                        </div>
                                    </div>
                                </>
                            )}
                            
                            {challengeDetail.status === 'in_progress' && (
                                <>
                                    <div className="goal-refund-info-row">
                                        <span className="goal-refund-info-label">현재 달성률</span>
                                        <span className="goal-refund-info-value-blue">{challengeDetail.completionRate}%</span>
                                    </div>
                                    <div className="goal-refund-info-border">
                                        <div className="goal-refund-info-row">
                                            <span className="goal-refund-final-label">예상 환급 금액</span>
                                            <span className="goal-refund-final-amount-blue">
                                                +{challengeDetail.estimatedRefund.toLocaleString()}원
                                            </span>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Action Button - 환급 상태에 따른 분기 처리 */}
                    {challengeDetail.status === 'completed' && (
                        <>
                            {/* refundStatus가 있으면 그걸 기준으로, 없으면 기본 로직 */}
                            {(!challengeDetail.refundStatus || challengeDetail.refundStatus === 'pending') && (
                                <button 
                                    className="goal-refund-action-button"
                                    onClick={handleRefundRequest}
                                    disabled={refundLoading}
                                >
                                    {refundLoading ? '처리 중...' : '환급 신청하기'}
                                </button>
                            )}

                            {challengeDetail.refundStatus === 'completed' && (
                                <div className="goal-refund-info-box" style={{ backgroundColor: '#f0f9ff', border: '1px solid #0ea5e9' }}>
                                    <div className="goal-refund-info-box-icon">
                                        <CheckCircle size={20} color="#059669" />
                                    </div>
                                    <div>
                                        <p className="goal-refund-info-box-text" style={{ color: '#0ea5e9' }}>환급 신청 완료</p>
                                        <p className="goal-refund-info-box-subtext">환급이 완료되어 포인트가 적립되었습니다</p>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                    
                    {challengeDetail.status === 'in_progress' && (
                        <div className="goal-refund-info-box">
                            <div className="goal-refund-info-box-icon">
                                <Clock size={20} color="#2563eb" />
                            </div>
                            <div>
                                <p className="goal-refund-info-box-text">챌린지 진행중</p>
                                <p className="goal-refund-info-box-subtext">챌린지 완료 후 환급 신청이 가능합니다</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );

    const RefundModal = () => {
        if (!showRefundModal || !refundResult) return null;

        const handleClose = () => {
            setShowRefundModal(false);
            setRefundResult(null);
            clearError();
        };

        const handleComplete = () => {
            setShowRefundModal(false);
            setRefundResult(null);
            setCurrentView('main');
            clearError();
        };

        return (
            <div className="goal-refund-modal-overlay" onClick={handleClose}>
                <div className="goal-refund-modal" onClick={(e) => e.stopPropagation()}>
                    <div className="goal-refund-modal-header">
                        <h3 className="goal-refund-modal-title">환급 완료</h3>
                        <button className="goal-refund-modal-close" onClick={handleClose}>
                            ✕
                        </button>
                    </div>
                    
                    <div className="goal-refund-modal-content">
                        <div className="goal-refund-modal-success-icon">
                            <CheckCircle size={32} color="#059669" />
                        </div>
                        <h4 className="goal-refund-modal-success-title">
                            환급이 완료되었습니다!
                        </h4>
                        <p className="goal-refund-modal-success-message">
                            포인트가 계정에 적립되었습니다
                        </p>
                        
                        <div className="goal-refund-modal-details">
                            <div className="goal-refund-modal-details-row">
                                <span className="goal-refund-modal-details-label">환급 금액</span>
                                <span className="goal-refund-modal-details-amount">
                                    {refundResult.refundAmount.toLocaleString()}원
                                </span>
                            </div>
                            <div className="goal-refund-modal-details-row">
                                <span className="goal-refund-modal-details-label">처리 완료일</span>
                                <span className="goal-refund-modal-details-date">{refundResult.processDate}</span>
                            </div>
                        </div>

                        <button 
                            className="goal-refund-modal-button goal-refund-modal-button-primary"
                            onClick={handleComplete}
                        >
                            확인
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div>
            {/* 메인 화면 */}
            {currentView === 'main' && (
                <>
                    {mainLoading && <LoadingView message="데이터를 불러오는 중..." />}
                    {mainError && <ErrorView error={mainError} onRetry={refetchMain} />}
                    {!mainLoading && !mainError && mainData && <MainView />}
                </>
            )}
            
            {/* 상세 화면 */}
            {currentView === 'detail' && (
                <>
                    {detailLoading && <LoadingView message="챌린지 정보를 불러오는 중..." />}
                    {detailError && <ErrorView error={detailError} onRetry={() => setCurrentView('main')} />}
                    {!detailLoading && !detailError && challengeDetail && <DetailView />}
                </>
            )}
            
            <RefundModal />
        </div>
    );
};

export default ChallengeRefundApp;
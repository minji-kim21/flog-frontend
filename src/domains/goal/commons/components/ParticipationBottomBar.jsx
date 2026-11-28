import { useState } from "react";
import SvgCalendar from "../../../../commons/icons/Calendar";
import "../css/ParticipationBottomBar.css";
import ChallengeOffcanvasCalendar from "./ChallengeOffcanvasCalendar";
import { useNavigate } from "react-router-dom";
import usePointService from "../../point/service/PointService";
import GoToChargeModal from './GoToChargeModal';

export default function ParticipationBottomBar({ participationInfo, onJoinChallenge, onHostJoin }) {
    const [showCalendar, setShowCalendar] = useState(false);
    const navigate = useNavigate();
    const { getCurrentPoint } = usePointService();

    // 날짜 클릭 핸들러
    const handleDateClick = () => {
        setShowCalendar(true);
    };
    const [chargeOpen, setChargeOpen] = useState(false);
    const [chargeLoading, setChargeLoading] = useState(false);
    const [shortageAmount, setShortageAmount] = useState(0);
    // 전용 오프너
    const goToChargeModal = (needed) => {
        setShortageAmount(Math.max(0, needed || 0));
        setChargeOpen(true);
    };

    // 부족 시 모달 오픈하도록 수정
    const handleJoinClick = async () => {
        try {
            const pointData = await getCurrentPoint();
            const currentBalance = pointData.balance ?? 0;
            const fee = participationInfo.feePoint ?? 0;

            if (currentBalance >= fee) {
                navigate(`/goal/challenge/${participationInfo.challengeId}/payment`);
            } else {
                goToChargeModal(fee - currentBalance);          // ✅ 여기!
            }
        } catch (e) {
            console.error('포인트 조회 실패:', e);
            navigate('/goal');
        }
    };

    // 모달 확인 → 충전 페이지로 이동
    const handleGoCharge = async () => {
        try {
            setChargeLoading(true);
            navigate('/goal/pointCharge', {
                state: {
                    redirectTo: `/goal/challenge/${participationInfo.challengeId}/payment`,
                    needed: shortageAmount,
                    from: 'challenge-join',
                }
            });
        } finally {
            setChargeLoading(false);
        }
    };
    // // 참가하기 버튼 클릭 - 결제 페이지로 이동
    // const handleJoinClick = async () => {
    //     try {
    //         const pointData = await getCurrentPoint();
    //         const currentBalance = pointData.balance; // balance 필드에서 포인트 값 추출

    //         if (currentBalance >= participationInfo.feePoint) {
    //             navigate(`/goal/challenge/${participationInfo.challengeId}/payment`);
    //         } else {
    //             navigate('/goal/pointCharge'); // 충전 페이지 경로로 수정하세요
    //         }
    //     } catch (error) {
    //         console.error('포인트 조회 실패:', error);
    //         // 에러 처리 (예: 로그인 페이지로 이동)
    //         navigate('/goal');
    //     }
    // };

    // 상태에 따른 알림 메시지 결정
    const getNoticeMessage = () => {
        const { permissions, participationType, hostJoinedStatus } = participationInfo;

        // 📌 리더인 경우
        if (participationType === 'CREATED') {
            // 리더가 참여하지 않은 경우
            if (permissions.needsHostJoin || hostJoinedStatus === 'HOST_NOT_JOINED') {
                return "리더가 참여해야 챌린지가 시작됩니다";
            }
            // 리더가 이미 참여한 경우 - 조건 수정!
            if (hostJoinedStatus === 'PARTICIPATED' || hostJoinedStatus === 'HOST_JOINED') {
                return "챌린지가 진행 중입니다";
            }
            return null;
        }
        // 📌 일반 사용자인 경우
        if (participationType === 'VISITOR') {
            // 이미 참여한 경우
            if (hostJoinedStatus === 'PARTICIPATED') {
                return "이미 참가 중인 챌린지입니다";
            }
            // 참여하지 않은 경우 - 메시지 없음
            return null;
        }

        return null;
    };

    // 버튼 내용 결정
    const getButtonContent = () => {
        const { permissions, hostJoinedStatus, participationType } = participationInfo;

        // 📌 리더가 아직 참여 안함
        if (permissions.needsHostJoin && participationType === 'CREATED') {
            return (
                <button className="join-button" onClick={handleJoinClick}>
                    참여하기
                </button>
            );
        }

        // 📌 이미 참여함 (리더 또는 일반 참여자)
        if (hostJoinedStatus === 'PARTICIPATED' || hostJoinedStatus === 'HOST_JOINED') {
            return (
                <div className="already-joined">
                    <i className="bi bi-check-lg" style={{ color: 'green' }}></i> 도전중 {participationType === 'CREATED' && '👑'}
                </div>
            );
        }

        // 📌 일반 사용자 참가 가능
        if (permissions.canJoin && participationType === 'VISITOR') {
            return (
                <button className="join-button" onClick={handleJoinClick}>
                    참가하기
                </button>
            );
        }

        // 📌 참가 불가
        return <div className="join-disabled">참여 불가</div>;
    };

    const noticeMessage = getNoticeMessage();

    return (
        <>
            {/* 바텀바 전체 컨테이너 */}
            <div className="participation-bottom-bar">

                {/* 📌 상태별 알림 메시지 */}
                <div className={`challenge-notice ${noticeMessage ? '' : 'd-none'}`}>
                    {noticeMessage && (
                        <>
                            <i className="bi bi-info-circle me-2"></i>
                            {noticeMessage}
                        </>
                    )}
                </div>

                {/* 📌 메인 바텀바 내용 */}
                <div className="bottom-bar-main">
                    {/* 날짜 영역 */}
                    <div className="date-section" onClick={handleDateClick}>
                        <div className="period-range">
                            {participationInfo.periodRange}
                        </div>
                        <div className="period-label">
                            {participationInfo.periodLabel}
                        </div>
                    </div>

                    {/* 버튼 영역 */}
                    <div className="button-section">
                        {getButtonContent()}
                    </div>
                </div>
            </div>

            {/* 📌 챌린지 달력 모달 */}
            {showCalendar && (
                <ChallengeOffcanvasCalendar
                    isOpen={showCalendar}
                    participationInfo={participationInfo}
                    onClose={() => setShowCalendar(false)}
                />
            )}
            <GoToChargeModal
                open={chargeOpen}
                onClose={() => !chargeLoading && setChargeOpen(false)}
                onConfirm={handleGoCharge}
                loading={chargeLoading}
                feePoint={participationInfo.feePoint}
                shortageAmount={shortageAmount}
            />
        </>
    );
}
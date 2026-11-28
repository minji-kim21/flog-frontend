import { ArrowLeft, CheckCircle, Home, Calendar, Users, Trophy } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import CommonGoalHeader from '../../commons/components/CommonGoalHeader';
import CommonGoalNoHeader from '../../commons/components/CommonGoalNoHeader';

export default function PaymentSuccessPage() {
    const { state } = useLocation(); // 여기서 데이터 받음
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const navigate = useNavigate();

    const handleMyChallenge = () => {
        navigate("/goal/myChallenge");
    };

    const handleHome = () => {
        navigate("/goal");
    };

    // 실제로는 useLocation으로 받아올 데이터
    // const mockData = {
    //     challengeTitle: "30일 다이어트 챌린지",
    //     feePoint: 10000,
    //     periodRange: "2024.08.20 ~ 2024.09.19",
    //     periodLabel: "30일간",
    //     participantCount: 157,
    //     startDate: "2024년 8월 20일",
    //     remainingBalance: 17500
    // };


    // 날짜 포맷터
    const fmt = (d) => {
        if (!d) return '';
        const [y, m, day] = d.split('-');
        return `${y}.${m}.${day}`;
    };

    // state → 화면용 데이터 변환 (폴백 포함)
    const view = useMemo(() => {
        const title = state?.challengeTitle ?? '챌린지';
        const feePoint = state?.feePoint ?? 0;
        const startDate = state?.startDate ?? '';
        const endDate = state?.endDate ?? '';
        const participantCount = state?.participantCount ?? 0;
        const remainingBalance = state?.remainingBalance ?? 0;
        const periodRange = (startDate && endDate) ? `${fmt(startDate)} ~ ${fmt(endDate)}` : '';
        const startDateLabel = startDate ? `${startDate.replaceAll('-', '.')} 시작` : '';
        return { title, feePoint, startDate, endDate, participantCount, remainingBalance, periodRange, startDateLabel };
    }, [state]);



    const currentDate = new Date().toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });

    return (
        <>
            <div className="container px-0" style={{ backgroundColor: '#fff', minHeight: '100vh' }}>
                {/* 헤더 */}
                {/* <CommonGoalNoHeader title="참가 완료" /> */}
                <div style={{ padding: '1rem', fontFamily: 'sans-serif' }}>
                    {/* 성공 아이콘 및 메시지 */}
                    <div style={{
                        textAlign: 'center',
                        padding: '2rem 0',
                        marginBottom: '0.6rem'
                    }}>
                        <CheckCircle style={{
                            width: '80px',
                            height: '80px',
                            color: '#26bba5',
                            marginBottom: '1rem'
                        }} />
                        <h2 style={{
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            color: '#333',
                            marginBottom: '0.5rem',
                            margin: 0
                        }}>
                            챌린지 참가가 완료되었습니다!
                        </h2>
                        <p style={{
                            fontSize: '0.9rem',
                            color: '#666',
                            margin: '0.5rem 0 0 0'
                        }}>
                            목표를 향해 함께 도전해보세요
                        </p>
                    </div>

                    {/* 챌린지 정보 카드 */}
                    <div style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '1.5rem',
                        marginBottom: '1.5rem',
                        backgroundColor: '#f8f9fa'
                    }}>
                        <h3 style={{
                            fontSize: '1.2rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem',
                            margin: '0 0 1rem 0',
                            color: '#333'
                        }}>
                            {view.title}
                        </h3>

                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.75rem',
                            fontSize: '0.9rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', color: '#666' }}>
                                <Calendar style={{ width: '16px', height: '16px', marginRight: '8px' }} />
                                <span>{view.periodRange}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', color: '#666' }}>
                                <Users style={{ width: '16px', height: '16px', marginRight: '8px' }} />
                                <span>{view.participantCount}명이 함께 참여 중</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', color: '#26bba5', fontWeight: 'bold' }}>
                                <Trophy style={{ width: '16px', height: '16px', marginRight: '8px' }} />
                                <span>시작일: {view.startDate}</span>
                            </div>
                        </div>
                    </div>

                    {/* 결제 내역 */}
                    <div style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '1.5rem',
                        marginBottom: '1rem'
                    }}>
                        <h3 style={{
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem',
                            margin: '0 0 1rem 0'
                        }}>
                            결제 내역
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>예치금</span>
                                <span style={{ fontWeight: '500' }}>{view.feePoint.toLocaleString()}원</span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>사용 포인트</span>
                                <span style={{ fontWeight: '500', color: '#dc3545' }}>-{view.feePoint.toLocaleString()}P</span>
                            </div>

                            <div style={{
                                borderTop: '1px solid #eee',
                                paddingTop: '0.75rem',
                                marginTop: '0.5rem'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>남은 포인트</span>
                                    <span style={{
                                        fontWeight: 'bold',
                                        fontSize: '1.2rem',
                                        color: '#26bba5'
                                    }}>
                                        {view.remainingBalance.toLocaleString()}P
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 참가 정보 */}
                    <div style={{
                        border: '1px solid #eee',
                        borderRadius: '8px',
                        padding: '1rem',
                        marginBottom: '1rem',
                        fontSize: '0.85rem',
                        color: '#666'
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '0.5rem'
                        }}>
                            <span>참가 일시</span>
                            <span>{currentDate}</span>
                        </div>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '0.5rem'
                        }}>
                            <span>챌린지 시작</span>
                            <span>{view.startDate}</span>
                        </div>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between'
                        }}>
                            <span>참가 번호</span>
                            <span>CH{Date.now().toString().slice(-6)}</span>
                        </div>
                    </div>

                    {/* 액션 버튼들 */}
                    <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
                        <button
                            onClick={handleMyChallenge}
                            style={{
                                flex: 1,
                                backgroundColor: '#fff',
                                color: '#26bba5',
                                border: '2px solid #26bba5',
                                fontWeight: 'bold',
                                padding: '0rem 1rem',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <Calendar style={{ width: '18px', height: '18px' }} />
                            내 챌린지
                        </button>

                        <button
                            onClick={handleHome}
                            style={{
                                flex: 1,
                                backgroundColor: '#26bba5',
                                color: 'white',
                                border: 'none',
                                fontWeight: 'bold',
                                padding: '1rem',
                                borderRadius: '8px',
                                fontSize: '1rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <Home style={{ width: '18px', height: '18px' }} />
                            홈으로
                        </button>
                    </div>

                    {/* 안내 메시지 */}
                    {/* <div style={{
                    backgroundColor: '#e8f5e8',
                    border: '1px solid #c3e6c3',
                    borderRadius: '8px',
                    padding: '1rem',
                    fontSize: '0.8rem',
                    color: '#2d5016',
                    lineHeight: '1.4'
                }}>
                    <strong>챌린지 참여 안내</strong><br />
                    • 챌린지는 {mockData.startDate}에 시작됩니다<br />
                    • 매일 인증을 통해 목표를 달성해보세요<br />
                    • 최종 달성률에 따라 예치금이 환급됩니다<br />
                    • 시작 전까지 참여 취소가 가능합니다
                </div> */}
                </div>
            </div>
        </>
    );
};

import React, { useEffect } from 'react';
import { ArrowLeft, CheckCircle, Home, CreditCard } from 'lucide-react';
import CommonGoalHeader from '../../commons/components/CommonGoalHeader';
import { useLocation, useNavigate } from 'react-router-dom';

export default function ChargeSuccessPage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    // 실제로는 useLocation으로 받아올 데이터
    const location = useLocation();
    const { amount, points, balance } = location.state || {};
    const navigate = useNavigate();

    useEffect(() => {
        if (amount == null || points == null || balance == null) {
            // 충전 페이지로 리다이렉트하거나 홈으로 보내기
            // navigate('/goal/pointCharge', { replace: true });
            // 또는 알림과 함께 홈으로
            // alert('잘못된 접근입니다.');
            // navigate('/goal', { replace: true });
            return;
        }
        window.scrollTo(0, 0);
    }, [amount, points, balance, navigate]);

    const mockData = {
        amount: amount || 0, // 충전한 원화
        points: points || 0, // 실제 충전된 포인트 (보너스 포함)
        balance: balance || 0 // 충전 후 총 포인트
    };

    const bonusPoints = mockData.points - mockData.amount;




    const currentDate = new Date().toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });

    const handleGoToHome = () => {
        navigate("/goal");
    };
    
    const handleGoToHistory =() =>{
        navigate("/goal/pointHistory");
    };

    return (
        <>

            <div className="container px-0" style={{ backgroundColor: '#fff', paddingTop: "2rem" }}>

                <div style={{ padding: '0rem 0.8rem', fontFamily: 'sans-serif' }}>
                    {/* 성공 아이콘 및 메시지 */}
                    <div style={{
                        textAlign: 'center',
                        padding: '2.4rem 0 0 0',
                        marginBottom: '1rem'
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
                            충전이 완료되었습니다!
                        </h2>
                        <p style={{
                            fontSize: '0.9rem',
                            color: '#666',
                            margin: '0.5rem 0 0 0'
                        }}>
                            포인트가 성공적으로 충전되었어요
                        </p>
                    </div>

                    {/* 통합된 충전 내역 및 잔액 */}
                    <div style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '1.5rem',
                        marginBottom: '0.8rem'
                    }}>
                        <h3 style={{
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem',
                            margin: '0 0 1rem 0'
                        }}>
                            충전 내역
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>충전 금액</span>
                                <span style={{ fontWeight: '500' }}>{mockData.amount.toLocaleString()}원</span>
                            </div>

                            {bonusPoints > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#666', fontSize: '0.9rem' }}>보너스 포인트</span>
                                    <span style={{ fontWeight: '500', color: '#26bba5' }}>+{bonusPoints.toLocaleString()}P</span>
                                </div>
                            )}

                            <div style={{
                                borderTop: '1px solid #eee',
                                paddingTop: '0.75rem',
                                marginTop: '0.5rem'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>총 충전 포인트</span>
                                    <span style={{
                                        fontWeight: 'bold',
                                        fontSize: '1.2rem',
                                        color: '#26bba5'
                                    }}>
                                        +{mockData.points.toLocaleString()}P
                                    </span>
                                </div>
                                
                                {/* 잔액 정보 통합 */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>현재 포인트 잔액</span>
                                    <span style={{
                                        fontWeight: 'bold',
                                        fontSize: '1.2rem',
                                        color: '#444343ff'
                                    }}>
                                        {mockData.balance.toLocaleString()}P
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 충전 정보 */}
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
                            <span>충전 일시</span>
                            <span>{currentDate}</span>
                        </div>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '0.5rem'
                        }}>
                            <span>결제 수단</span>
                            <span>신용/체크카드</span>
                        </div>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between'
                        }}>
                            <span>거래 번호</span>
                            <span>TXN{Date.now().toString().slice(-8)}</span>
                        </div>
                    </div>

                    {/* 액션 버튼들 */}
                    <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
                        <button onClick={handleGoToHistory}
                            style={{
                                flex: 1,
                                backgroundColor: '#fff',
                                color: '#26bba5',
                                border: '2px solid #26bba5',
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
                            <CreditCard style={{ width: '18px', height: '18px' }} />
                            포인트 내역
                        </button>

                        <button onClick={handleGoToHome}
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
                        backgroundColor: '#fff3cd',
                        border: '1px solid #ffeaa7',
                        borderRadius: '8px',
                        padding: '1rem',
                        fontSize: '0.8rem',
                        color: '#856404',
                        lineHeight: '1.4'
                    }}>
                        💡 <strong>포인트 사용 안내</strong><br />
                        • 충전된 포인트는 챌린지 참여 시 사용할 수 있습니다<br />
                        • 포인트 유효기간은 충전일로부터 1년입니다<br />
                        • 환불은 충전 후 7일 이내에만 가능합니다
                    </div> */}
                </div>
            </div>
        </>
    );
};

import React, { useEffect, useState } from 'react';
import { CreditCard, Smartphone, Building2 } from 'lucide-react';
import CommonGoalHeader from '../../commons/components/CommonGoalHeader';
import { useNavigate } from 'react-router-dom';
import { requestPayment } from '../../service/tossService'; // tossService 경로 수정
import { jwtDecode } from 'jwt-decode'; // jwt-decode import
import usePointService from '../service/PointService';
import CommonNaviGoalHeader from '../../commons/components/CommonNaviGoalHeader';

export default function PointChargingPage() {
    const [selectedAmount, setSelectedAmount] = useState(10000);
    const [selectedPayment, setSelectedPayment] = useState('card');
    const [currentPoint, setCurrentPoint] = useState(0);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    const { chargePoint, getCurrentPoint } = usePointService(); 

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            const decodedUser = jwtDecode(token);
            setUser(decodedUser);
        }

        const fetchData = async () => {
            try {
                const data = await getCurrentPoint();
                setCurrentPoint(data.balance);
            } catch (error) {
                console.error("포인트 조회 실패:", error);
            }
        };
        fetchData();
    }, []);

    // // 기존 충전 함수
    // const handleCharge_old = async () => {
    //     if (!selectedAmount || selectedAmount <= 0) {
    //         alert("충전 금액을 선택해주세요.");
    //         return;
    //     }

    //     try {
    //         // 원화를 포인트로 변환해서 API에 전송 (1원 = 1포인트 + 보너스)
    //         const pointsToCharge = selectedAmount + bonusPoints;
            
    //         const data = await chargePoint(pointsToCharge); // 포인트로 전송
    //         console.log("API 호출 성공, 받은 데이터:", data);
    //         if (data.result === "success") {
    //             navigate("/goal/pointCharge/success", {
    //                 state: {
    //                     amount: selectedAmount, // UI용 (원화)
    //                     points: pointsToCharge, // 실제 충전된 포인트
    //                     balance: data.balance 
    //                 } 
    //             });
    //         }
    //     } catch (error) {
    //         alert(error.response?.data?.message || "포인트 충전 중 오류가 발생했습니다.");
    //     }
    // };

    const handleCharge = async () => {
        if (!selectedAmount || selectedAmount <= 0) {
            alert("충전 금액을 선택해주세요.");
            return;
        }
        if (!user) {
            alert("로그인 정보가 없습니다.");
            return;
        }

        const orderName = `${selectedAmount.toLocaleString()}포인트 충전`;
        requestPayment(selectedAmount, orderName, user);
    };

    const quickAmounts = [
        { value: 2000, label: '2천원' },
        { value: 5000, label: '5천원' },
        { value: 10000, label: '1만원' },
        { value: 30000, label: '3만원' },
        { value: 50000, label: '5만원' },
        { value: 100000, label: '10만원' }
    ];

    const paymentMethods = [
        { id: 'card', name: '신용/체크카드', icon: CreditCard },
        { id: 'phone', name: '휴대폰 결제', icon: Smartphone },
        { id: 'bank', name: '계좌이체', icon: Building2 }
    ];

    const bonusRate = selectedAmount >= 50000 ? 10 : selectedAmount >= 30000 ? 5 : 0;
    const bonusPoints = Math.floor(selectedAmount * (bonusRate / 100));

    return (
        <>
        <div className="container px-0">
            <CommonNaviGoalHeader title="포인트 충전" link='/goal' />
        </div>
            <div className="container px-0" style={{ backgroundColor: '#fff'}}>
                <div style={{ padding: '1rem 1rem 0.4rem 1rem', fontFamily: 'sans-serif' }}>
                    {/* 현재 포인트 섹션 */}
                    
                    <div style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '1rem',
                        marginBottom: '1.5rem'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            marginBottom: '0.5rem'
                        }}>
                            <span style={{ fontWeight: 'bold' }}>현재 포인트 잔액</span>
                            <span style={{
                                backgroundColor: '#26bba5',
                                color: 'white',
                                fontWeight: 'bold',
                                padding: '0.1rem 0.4rem',
                                borderRadius: '4px',
                                fontSize: '0.8rem'
                            }}>
                                {currentPoint.toLocaleString()} P
                            </span>
                        </div>
                        <p style={{ fontSize: '0.875rem', margin: 0, color: '#666' }}>
                            충전한 포인트로 더 많은 챌린지에 참여해보세요!
                        </p>
                    </div>

                    {/* 충전 금액 선택 */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 'bold' }}>충전 금액</h3>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '0.75rem',
                            marginBottom: '1rem'
                        }}>
                            {quickAmounts.map(amount => (
                                <button
                                    key={amount.value}
                                    onClick={() => setSelectedAmount(amount.value)}
                                    style={{
                                        padding: '0.75rem',
                                        border: selectedAmount === amount.value ? '2px solid #26bba5' : '1px solid #eee',
                                        borderRadius: '8px',
                                        backgroundColor: selectedAmount === amount.value ? '#f0fffe' : '#fff',
                                        fontWeight: selectedAmount === amount.value ? 'bold' : 'normal',
                                        color: selectedAmount === amount.value ? '#26bba5' : '#333',
                                        cursor: 'pointer',
                                        fontSize: '0.9rem',
                                        textAlign: 'center'
                                    }}
                                >
                                    {amount.label}
                                </button>
                            ))}
                        </div>

                        {/* 직접 입력 - 비활성화 */}
                        <div style={{ position: 'relative' }}>
                            <input
                                type="text"
                                value={selectedAmount.toLocaleString()}
                                readOnly
                                disabled
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '1px solid #eee',
                                    borderRadius: '8px',
                                    fontSize: '1rem',
                                    textAlign: 'center',
                                    boxSizing: 'border-box',
                                    backgroundColor: '#f5f5f5',
                                    color: '#999',
                                    cursor: 'not-allowed'
                                }}
                                placeholder="위 버튼으로 금액을 선택해주세요"
                            />
                            <span style={{
                                position: 'absolute',
                                right: '12px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: '#999'
                            }}>원</span>
                        </div>

                        {/* 보너스 안내 */}
                        {bonusRate > 0 && (
                            <div style={{
                                marginTop: '1rem',
                                padding: '0.75rem',
                                backgroundColor: '#fff3cd',
                                border: '1px solid #ffeaa7',
                                borderRadius: '8px',
                                fontSize: '0.875rem',
                                color: '#856404'
                            }}>
                                🎉 보너스 {bonusRate}%! +{bonusPoints.toLocaleString()}P 추가 적립
                            </div>
                        )}
                    </div>

                    {/* 결제 수단 선택 */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 'bold' }}>결제 수단</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {paymentMethods.map(method => {
                                const IconComponent = method.icon;
                                return (
                                    <div
                                        key={method.id}
                                        onClick={() => setSelectedPayment(method.id)}
                                        style={{
                                            padding: '0.75rem',
                                            border: selectedPayment === method.id ? '2px solid #26bba5' : '1px solid #eee',
                                            borderRadius: '8px',
                                            backgroundColor: selectedPayment === method.id ? '#f0fffe' : '#fff',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between'
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <IconComponent style={{
                                                width: '20px',
                                                height: '20px',
                                                marginRight: '12px',
                                                color: selectedPayment === method.id ? '#26bba5' : '#666'
                                            }} />
                                            <span style={{
                                                fontWeight: selectedPayment === method.id ? 'bold' : 'normal',
                                                color: selectedPayment === method.id ? '#26bba5' : '#333'
                                            }}>
                                                {method.name}
                                            </span>
                                        </div>
                                        {selectedPayment === method.id && (
                                            <div style={{
                                                width: '20px',
                                                height: '20px',
                                                borderRadius: '50%',
                                                backgroundColor: '#26bba5',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'white',
                                                fontSize: '12px'
                                            }}>
                                                ✓
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* 결제 정보 요약 */}
                    <div style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '1rem',
                        marginBottom: '1.1rem'
                    }}>
                        <h3 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 'bold' }}>결제 정보</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>현재 보유 포인트</span>
                                <span style={{ fontWeight: '500' }}>{currentPoint.toLocaleString()}P</span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>충전 금액</span>
                                <span style={{ fontWeight: '500' }}>{selectedAmount.toLocaleString()}원</span>
                            </div>

                            {bonusPoints > 0 && (
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: '#666', fontSize: '0.9rem' }}>보너스 포인트</span>
                                    <span style={{ fontWeight: '500', color: '#26bba5' }}>+{bonusPoints.toLocaleString()}P</span>
                                 </div>
                            )}

                            <div style={{
                                borderTop: '1px solid #eee',
                                paddingTop: '0.5rem',
                                marginTop: '0.5rem'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>충전 후 포인트</span>
                                    <span style={{
                                        fontWeight: 'bold',
                                        fontSize: '1.1rem',
                                        color: '#26bba5'
                                    }}>
                                        {(currentPoint + selectedAmount + bonusPoints).toLocaleString()}P
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 충전 버튼 */}
                    <button
                        style={{
                            width: '100%',
                            backgroundColor: '#26bba5',
                            color: 'white',
                            fontWeight: 'bold',
                            padding: '1rem',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            cursor: 'pointer',
                            marginBottom: '1rem'
                        }}
                        onClick={handleCharge}
                    >
                        {selectedAmount.toLocaleString()}원 충전하기
                    </button>

                    {/* 이용 약관 */}
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <p style={{
                            fontSize: '0.75rem',
                            color: '#999',
                            margin: 0,
                            lineHeight: '1.4'
                        }}>
                            충전 시 <span style={{ color: '#26bba5', textDecoration: 'underline' }}>이용약관</span> 및
                            <span style={{ color: '#26bba5', textDecoration: 'underline' }}> 결제약관</span>에 동의한 것으로 간주됩니다.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};
""

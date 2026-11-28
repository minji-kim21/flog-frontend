import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import baseURL from '../../../../commons/util/apiBaseURL';
import { jwtDecode } from 'jwt-decode';

export default function TossSuccessPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const [userInfo, setUserInfo] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            const decodedUser = jwtDecode(token);
            setUserInfo(decodedUser);
        }
    }, []);

    useEffect(() => {
        if (!userInfo) return;

        const queryParams = new URLSearchParams(location.search);
        const paymentKey = queryParams.get('paymentKey');
        const orderId = queryParams.get('orderId');
        const amount = queryParams.get('amount');

        const confirmPayment = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await axios.post(`${baseURL}/goal/toss/confirm?userNo=${userInfo.sub}`, {
                    paymentKey,
                    orderId,
                    amount: parseInt(amount, 10),
                }, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.status === 200 && response.data) {
                    const { totalAmount, newBalance, bonusPoints } = response.data;
                    
                    // 2초 후 성공 페이지로 이동
                    setTimeout(() => {
                        navigate('/goal/pointCharge/success', {
                            replace: true,
                            state: {
                                amount: totalAmount,
                                points: totalAmount + bonusPoints,
                                balance: newBalance,
                            }
                        });
                    }, 1000);

                } else {
                    navigate('/goal/toss/fail', { state: { message: response.data.message || '결제 승인 실패' } });
                }
            } catch (error) {
                console.error("결제 승인 중 오류 발생:", error);
                navigate('/goal/toss/fail', { state: { message: error.response?.data?.message || '결제 승인 중 오류가 발생했습니다.' } });
            }
        };

        confirmPayment();
    }, [location, navigate, userInfo]);

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>결제 승인 중...</h2>
            <p>잠시만 기다려주세요.</p>
        </div>
    );
}
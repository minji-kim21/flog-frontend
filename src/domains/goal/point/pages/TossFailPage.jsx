import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function TossFailPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);

    const errorCode = queryParams.get('code');
    const errorMessage = queryParams.get('message');

    return (
        <div style={{ textAlign: 'center', marginTop: '50px', padding: '20px' }}>
            <h2>결제 실패</h2>
            <p style={{ color: 'red', marginBottom: '20px' }}>{errorMessage || '알 수 없는 이유로 결제에 실패했습니다.'}</p>
            <p>에러코드: {errorCode}</p>
            <button onClick={() => navigate('/goal/pointCharge')} style={{ padding: '10px 20px', marginTop: '20px' }}>
                충전 페이지로 돌아가기
            </button>
        </div>
    );
}

// src/components/OAuthCallback.jsx (새 파일 생성)
import { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginAction } from '../../redux/authSlice';

export default function OAuthCallback() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    useEffect(() => {
        const token = searchParams.get('token');
        const id = searchParams.get('id');
        const nickname = searchParams.get('nickname');
        const img = searchParams.get('img');
        
        console.log('OAuth 콜백 파라미터:', { token, id, nickname, img });
        
        if (token && id && nickname) {
            // 토큰 저장
            localStorage.setItem('token', token);
            
            // Redux에 사용자 정보 저장
            dispatch(loginAction({ 
                id: parseInt(id), 
                nickname: decodeURIComponent(nickname), 
                img: img || null 
            }));
            
            console.log('OAuth 로그인 완료, 홈으로 이동');
            
            // 홈으로 리다이렉트 (파라미터 없는 깨끗한 URL)
            navigate('/', { replace: true });
        } else {
            console.log('OAuth 파라미터가 없음, 홈으로 이동');
            // 파라미터가 없으면 그냥 홈으로
            navigate('/', { replace: true });
        }
    }, [searchParams, navigate, dispatch]);

    return (
        <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100vh',
            fontSize: '18px'
        }}>
            로그인 처리 중...
        </div>
    );
}
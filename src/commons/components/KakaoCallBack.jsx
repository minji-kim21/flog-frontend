// src/components/KakaoCallback.jsx
import { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginAction } from '../../redux/authSlice';

export default function KakaoCallback() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        const token = searchParams.get('token');
        const id = searchParams.get('id');
        const nickname = searchParams.get('nickname');
        const img = searchParams.get('img');

        console.log('카카오 로그인 콜백 파라미터:', { token, id, nickname, img });

        if (token && id && nickname) {
            localStorage.setItem('token', token);

            dispatch(loginAction({
                id: parseInt(id),
                nickname: decodeURIComponent(nickname),
                img: img || null,
                provider: 'kakao'
            }));

            console.log('카카오 로그인 완료, 홈으로 이동');
            navigate('/', { replace: true });
        } else {
            console.warn('카카오 로그인 파라미터 없음, 홈으로 이동');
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
            카카오 로그인 처리 중...
        </div>
    );
}

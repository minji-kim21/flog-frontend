// src/hooks/useFireworks.js
import { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import heart from '../../assets/homeHeart.png'

const useFireworks = () => {
    const [isExploding, setIsExploding] = useState(false);
    const [windowDimensions, setWindowDimensions] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    });

    useEffect(() => {
        const handleResize = () => {
            setWindowDimensions({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const startFireworks = () => {
        setIsExploding(true);
        setTimeout(() => {
            setIsExploding(false);
        }, 8000);
    };

    const FireworksComponent = () => {
        if (!isExploding) {
            return null;
        }

        return (
            <Confetti
                width={windowDimensions.width}
                height={windowDimensions.height}
                recycle={false}
                numberOfPieces={200}
                gravity={0.1}
                initialVelocityX={{ min: -10, max: 10 }}
                style={{ position: 'fixed', top: 0, left: 0, zIndex: 9999 }}
            />
        );
    };

    // ✨ 환영 문구 컴포넌트 추가
    const WelcomeMessage = () => {
        if (!isExploding) {
            return null;
        }

        return (
            <>
                <div style={{
                    position: 'fixed',
                    top: '10%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 10000,
                    color: 'rgba(20, 51, 110, 1)',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                    backgroundColor: 'rgba(255, 255, 255, 0.48)'
                    // 폰트 크기 및 색상, 그림자는 자유롭게 조절 가능
                }}>
                    <img src={heart} alt="heart" style={{ width: '1rem' }} />
                    환영합니다!
                    <img src={heart} alt="heart" style={{ width: '1rem' }} />
                </div>
            </>
        );
    };

    // ✨ 반환 값에 WelcomeMessage 추가
    return { startFireworks, FireworksComponent, WelcomeMessage };
};

export default useFireworks;
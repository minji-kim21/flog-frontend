import { useEffect, useState } from "react";
import newLogo2 from '../../assets/newLogo2.png';
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function RegisterWelcome() {
    const [confettiVisible, setConfettiVisible] = useState(true);
    const [currentFeature, setCurrentFeature] = useState(0);
    const navigate = useNavigate();
    const { state } = useLocation(); // { nickname } (옵션)
    const isLoggedIn = useSelector((s) => s.auth.isLoggedIn);

    useEffect(() => {
        if (!isLoggedIn) navigate("/"); // 로그인 안 돼 있으면 로그인 화면으로
    }, [isLoggedIn, navigate]);

    if (!isLoggedIn) return null;
    // 예시 사용자 데이터 (실제로는 props나 상태에서 받아올 데이터)
    const nickname = "김철수"; // state?.nickname || "새로운 멤버"

    useEffect(() => {
        // 5초 후 색종이 효과 제거
        const timer = setTimeout(() => {
            setConfettiVisible(false);
        }, 5000);
        return () => clearTimeout(timer);
    }, []);

    // 기능 슬라이드 효과
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentFeature(prev => (prev + 1) % 5);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const features = [
        {
            icon: "💰",
            title: "가계부 관리",
            description: "수입과 지출을 관리하고 자산을 늘려나가세요",
            color: "#4CAF50",
            detail: "월별 분석 리포트와 목표 설정으로 더 효율적인 자산 관리"
        },
        {
            icon: "💪",
            title: "운동 기록",
            description: "운동 루틴을 설정하고 건강한 습관을 만들어보세요",
            color: "#FF6B35",
            detail: "개인 맞춤 운동 계획과 진척도 추적으로 목표 달성"
        },
        {
            icon: "🥗",
            title: "식단 관리",
            description: "균형 잡힌 식단으로 더 건강한 라이프스타일을 실현하세요",
            color: "#26C6DA",
            detail: "칼로리 계산과 영양소 분석으로 과학적인 식단 관리"
        },
        {
            icon: "🏆",
            title: "챌린지 참여",
            description: "다양한 챌린지에 참여하며 동기부여를 받아보세요",
            color: "#AB47BC",
            detail: "친구들과 함께하는 챌린지로 재미있게 목표 달성"
        }, {
            icon: "📅",
            title: "일정 관리",
            description: "중요한 일정과 할 일을 체계적으로 관리하세요",
            color: "#FF9800",
            detail: "알림 기능과 우선순위 설정으로 효율적인 시간 관리"
        }
    ];

    const handleStartFlog = () => {
        // alert('FLOG 홈 화면으로 이동합니다!');
        navigate("/")
    };

    return (
        <div
            style={{
                overflow: "hidden",
                position: "relative"
            }}
        >
            {/* Confetti Animation */}
            {confettiVisible && (
                <>
                    {[...Array(15)].map((_, i) => (
                        <div
                            key={i}
                            style={{
                                position: "absolute",
                                left: `${Math.random() * 100}%`,
                                width: "8px",
                                height: "8px",
                                backgroundColor: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#feca57", "#ff9ff3"][i % 6],
                                borderRadius: "50%",
                                animation: `confettiFall 3s linear infinite`,
                                animationDelay: `${i * 0.15}s`,
                                zIndex: 10
                            }}
                        />
                    ))}
                </>
            )}

            <div style={{ padding: "14px", position: "relative", zIndex: 5 }}>
                {/* 메인 카드 */}
                <div
                    style={{
                        maxWidth: "400px",
                        margin: "0 auto",
                        background: "rgba(255, 255, 255, 0.95)"

                    }}
                >
                    <div style={{ padding: "30px 10px", textAlign: "center" }}>

                        <div>
                            <img src={newLogo2} alt="개구리 로고" className="img-fluid" style={{ maxWidth: '12rem', marginBottom: "3rem", marginTop: "3rem" }} />
                        </div>
                        {/* 축하 아이콘 */}
                        {/* <div
                            style={{
                                fontSize: "3.5rem",
                                marginBottom: "20px",
                                animation: "bounce 2s infinite"
                            }}
                        >
                            🎉
                        </div> */}
                        {/* 환영 메시지 */}
                        <div style={{ marginBottom: "25px" }}>
                            <div
                                style={{
                                    padding: "16px",
                                    borderRadius: "8px",
                                    background: "white",
                                    border: "1px solid #ddd",
                                    marginBottom: "15px",
                                    boxShadow: "0 2px 2px rgba(0, 0, 0, 0.1)"
                                }}
                            >
                                <strong style={{ fontSize: "1.1rem", color: "#333" }}>
                                    {state?.nickname ? `${state.nickname}님 반갑습니다` : "회원님 반갑습니다"}
                                </strong>
                                <br />
                                <span style={{ fontSize: "0.95rem", color: "#666" }}>
                                    FLOG와 함께 추억을 쌓아가요
                                </span>
                            </div>
                        </div>


                        {/* 주요 기능 소개 - 슬라이드 형태 */}
                        <div style={{ marginBottom: "25px" }}>
                            <h6 style={{ color: "#7f8c8d", marginBottom: "15px", fontSize: "1rem" }}>
                                이제 이런 기능들을 사용할 수 있어요
                            </h6>

                            {/* 현재 활성화된 기능 강조 표시 */}
                            <div
                                style={{
                                    padding: "20px",
                                    borderRadius: "15px",
                                    background: "rgba(255, 255, 255, 0.9)",
                                    border: `3px solid ${features[currentFeature].color}`,
                                    marginBottom: "15px",
                                    transition: "all 0.5s ease"
                                }}
                            >
                                <div style={{ fontSize: "2rem", marginBottom: "8px" }}>
                                    {features[currentFeature].icon}
                                </div>
                                <div style={{ fontWeight: "700", color: "#2c3e50", marginBottom: "5px" }}>
                                    {features[currentFeature].title}
                                </div>
                                <div style={{ fontSize: "0.9rem", color: "#5a6c7d", marginBottom: "8px" }}>
                                    {features[currentFeature].description}
                                </div>
                                <div style={{ fontSize: "0.8rem", color: "#95a5a6", fontStyle: "italic" }}>
                                    {features[currentFeature].detail}
                                </div>
                            </div>

                            {/* 기능 인디케이터 */}
                            <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
                                {features.map((_, index) => (
                                    <div
                                        key={index}
                                        style={{
                                            width: "8px",
                                            height: "8px",
                                            borderRadius: "50%",
                                            background: currentFeature === index ? features[index].color : "#dee2e6",
                                            transition: "all 0.3s ease",
                                            cursor: "pointer"
                                        }}
                                        onClick={() => setCurrentFeature(index)}
                                    />
                                ))}
                            </div>
                        </div>


                        {/* 액션 버튼들 */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                            <button
                                style={{
                                    padding: "15px 30px",
                                    background: "#80d02b",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "4px",
                                    fontSize: "1.1rem",
                                    fontWeight: "700",
                                }}
                                onClick={handleStartFlog}
                            >
                                FLOG 시작하기
                            </button>

                        </div>
                    </div>
                </div>


            </div>

            {/* CSS 애니메이션 */}
            <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-8px); }
          60% { transform: translateY(-4px); }
        }
        
        @keyframes confettiFall {
          0% { 
            transform: translateY(-100vh) rotate(0deg); 
            opacity: 1; 
          }
          100% { 
            transform: translateY(100vh) rotate(720deg); 
            opacity: 0; 
          }
        }
      `}</style>
        </div>
    );
}


// import { useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// export default function RegisterWelcome() {
//   const navigate = useNavigate();
//   const { state } = useLocation(); // { nickname } (옵션)
//   const isLoggedIn = useSelector((s) => s.auth.isLoggedIn);

//   useEffect(() => {
//     if (!isLoggedIn) navigate("/"); // 로그인 안 돼 있으면 로그인 화면으로
//   }, [isLoggedIn, navigate]);

//   if (!isLoggedIn) return null;

//   return (
//     <div className="container py-5 text-center">
//       <h5>가입을 축하합니다 🎉</h5>
//       <p className="text-muted mt-2">{state?.nickname ? `${state.nickname}님, 환영해요!` : `지금 바로 시작해볼까요?`}</p>

//       <button className="btn btn-dark mt-3" onClick={() => navigate("/")}>
//         시작하기
//       </button>
//     </div>
//   );
// }

import { useDispatch } from "react-redux";
// import smilefrog from '../../assets/smilefrog.png';
import newLogo2 from '../../assets/newLogo2.png';
import kakaoIcon from '../../assets/kakao-icon.png';
import naverIcon from '../../assets/naverIcon.png';
import googleIcon from '../../assets/googleIcon.png';
import "../css/Login.css"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useUserService from "../service/userService";
import { loginAction } from "../../redux/authSlice";
import baseURL from "../util/apiBaseURL";
import { message } from "antd";
import AlertModal from '../../domains/exercise/components/commons/AlertModal.jsx'

export default function Login() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { login } = useUserService();
    const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState({
        title: '',
        message: ''
    });

    // 로그인 에러 메시지 상태 추가
    const [loginError, setLoginError] = useState('');

    const showAlertModal = (title, message) => {
        setIsAlertModalOpen(true);
        setModalContent({ title, message });
    }

    const [formData, setFormData] = useState({
        accountName: 'q001',
        password: '!@#$Qwer'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
        // 입력 변경 시 에러 초기화
        setLoginError('');
    }

    // 엔터처리
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleLogin();
        }
    };

    const handleRegister = () => {
        navigate('/register');
    }

    const handleLogin = async () => {
        try {
            console.log(formData);
            const json = await login(formData);
            console.log("서버 응답 (토큰 확인):", json);
            localStorage.setItem("token", json.token);

            // dispatch(loginAction({ isLoggedIn: true })); -> 이거 authSlice에서 action처리해서 필요없음 


            const { id, nickname, img } = json.userInfo;
            // json의 userInfo 로부터 필요한 값만 추출 -> 아래코드는 위에 코드 풀어쓴것
            // const id = json.userInfo.id;
            // const nickname = json.userInfo.nickname;
            // const img = json.userInfo.img;

            // Redux에 로그인 정보 저장
            dispatch(loginAction({ id, nickname, img }));
        } catch (error) {
            console.error(error);
            showAlertModal(
                '알림',
                <>
                    <div>로그인에 실패했습니다.</div>
                    <div>아이디와 비밀번호를 확인하세요.</div>
                </>
            );
            setLoginError("비밀번호가 맞지 않습니다. 다시 확인해주세요"); // 🔴 밑줄 에러 메시지
            // alert("로그인에 실패했습니다. 아이디와 비밀번호를 확인하세요.");
            setFormData(prev => ({
                ...prev, password: ''
            }))
            return;
        }


        navigate('/');
    };

    // const handleLogin = async() => {
    //     try{
    //         const json = await login(formData);
    //         localStorage.setItem("token", json.token);

    //         // JWP 디코딩X 필요한 값만 가져오기
    //         const decoded = jwtDecode(json.token);
    //         const id = decoded.sub;
    //         const nickname = decoded.nickname;

    //         dispatch(loginAction({id, nickname}));
    //     } catch(error){
    //         console.error(error);
    //         alert("로그인에 실패했습니다. 아이디와 비밀번호를 확인하세요.");
    //         setFormData(prev => ({
    //             ...prev, password: ''
    //         }))
    //         return;
    //     }
    //     navigate('/');
    // }

    const handleKakaoLogin = () => {
        window.location.href = `${baseURL}/oauth2/authorization/kakao`;
    };

    const GOOGLE_CLIENT_ID = '420551513522-fk7e55rghk90t45ohm9mqjlhdk67mo74.apps.googleusercontent.com';
    // const GOOGLE_REDIRECT_URI = 'http://localhost:8080/api/auth/google/callback'; // 백엔드 콜백 URI로 대체

    const handleGoogleLogin = () => {
        const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${GOOGLE_CLIENT_ID}&redirect_uri=${baseURL}/api/auth/google/callback&response_type=code&scope=email profile&access_type=offline&prompt=consent`;
        window.location.href = googleAuthUrl;
    };


    // 네이버 로그인 정보
    const NAVER_CLIENT_ID = '02Xga90wuoS3BcwcAQH0'; // 환경변수 사용 권장
    const NAVER_REDIRECT_URI = 'https://flogapi.null-pointer-exception.com//api/auth/naver/callback';

    const handleNaverLogin = () => {
        // CSRF 공격 방지를 위한 동적 state 생성
        const state = generateState();

        // 생성된 state 값을 세션 스토리지에 저장
        sessionStorage.setItem('naver_oauth_state', state);

        // 네이버 인증 URL 생성
        const naverAuthUrl = `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=${NAVER_CLIENT_ID}&redirect_uri=${NAVER_REDIRECT_URI}&state=${state}`;

        // 네이버 로그인 페이지로 리디렉션
        window.location.href = naverAuthUrl;
    };

    // 고유한 state 값을 생성하는 함수
    const generateState = () => {
        const randomString = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        return randomString;
    };


    return (
        <>
            <div className="login-wrapper">
                <div className="login-box">
                    <div className="container">
                        <div className="row">
                            <div className="col text-center mb-4">
                                {/* <h1 className="text-center">Login</h1> */}
                                <img src={newLogo2} alt="개구리 로고" className="img-fluid" style={{ maxWidth: '12rem' }} />
                            </div>
                        </div>

                        {/* formdata */}
                        <div className="row mt-3">
                            <div className="col">
                                <div className="form-group">
                                    <input name="accountName" value={formData.accountName} onChange={handleChange}
                                        onKeyDown={handleKeyDown}
                                        type="text" className="form-control form-control-custom" placeholder=""
                                        id="accountName" />
                                    {/*<label htmlFor="accountName" className="form-label-custom">아이디</label>*/}
                                    <label htmlFor="accountName" className="form-label-custom">아이디</label>
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col">
                                <div className="form-group">
                                    <input name="password" value={formData.password} onChange={handleChange} onKeyDown={handleKeyDown}
                                        type="password" className="form-control form-control-custom" placeholder="" id="password" />
                                    <label htmlFor="password" className="form-label-custom">비밀번호</label>
                                </div>
                            </div>
                        </div>
                        {/* 에러 메시지 표시 */}
                        {loginError && (
                            <div className="invalid-feedback d-block" style={{ marginBottom: '0.1rem', paddingLeft: '0.4rem' }}>
                                {loginError}
                            </div>
                        )}
                        <div className="row">
                            <div className="col">
                                <button onClick={handleLogin} className="form-control login-button fw-bold">로그인</button>
                            </div>
                        </div>
                        <div className="row mt-2" onClick={handleRegister}>
                            <div className="col" style={{ fontSize: "small" }}>
                                <span>아직 FLOG 회원이 아니신가요?</span>
                            </div>
                            <div className="col-auto text-end cursor fw-bold" style={{ fontSize: "small" }}>
                                <span>회원가입</span>
                            </div>
                        </div>
                        <hr className="mt-2" />
                        <div className="social-login-container">
                            <button className="social-login-button" onClick={handleKakaoLogin}>
                                <img src={kakaoIcon} alt="Kakao" className="social-login-icon" />
                            </button>
                            <button className="social-login-button" onClick={handleGoogleLogin}>
                                <img src={googleIcon} alt="Google" className="social-login-icon" />
                            </button>
                            <button className="social-login-button" onClick={handleNaverLogin}>
                                <img src={naverIcon} alt="Naver" className="social-login-icon" />
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            <AlertModal
                isOpen={isAlertModalOpen}
                onClose={() => { setIsAlertModalOpen(false) }}
                title={modalContent.title}
                message={modalContent.message}
            />

        </>
    )
}
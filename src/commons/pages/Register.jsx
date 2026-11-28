import { useState, useEffect } from "react";
import mainLogo from "../../assets/newLogo3.png";
import "../css/Register.css";
import SvgBack from "../icons/back";
import usePageService from "../service/pageService";
import useUserService from "../service/userService";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginAction } from "../../redux/authSlice";
import SuccessModal from "../../domains/exercise/components/commons/SuccessModal";
import AlertModal from "../../domains/exercise/components/commons/AlertModal";

export default function Register() {
    const [formData, setFormData] = useState({
        accountName: '',
        password: '',
        confirmPassword: '',
        nickname: '',
        gender: 'M',
        email: '',
        phone: '',
        birth: ''
    });

    const [errors, setErrors] = useState({});
    const [isValid, setIsValid] = useState(false);
    const [touched, setTouched] = useState({});
    const [isLoading, setIsLoading] = useState(false); // 로딩 상태 추가
    const [isAccountAvailable, setIsAccountAvailable] = useState(0); // 아이디 중복검사 통과 여부
    const [successOpen, setSuccessOpen] = useState(false);
    const [alertOpen, setAlertOpen] = useState(false);
    const [alertMsg, setAlertMsg] = useState("");

    const navigate = useNavigate();
    const { register, checkDuplicate, login } = useUserService();
    const { goToBack } = usePageService();

    // 유효성 검증 함수들
    const validateAccountName = (accountName) => {
        if (!accountName.trim()) return "아이디를 입력하세요.";
        if (accountName.length < 4) return "아이디는 최소 4자 이상이어야 합니다.";
        if (accountName.length > 20) return "아이디는 최대 20자까지 가능합니다.";

        const forbiddenPrefixes = ["google_", "naver_", "kakao_"];
        const lowerAccountName = accountName.toLowerCase();
        if (forbiddenPrefixes.some(prefix => lowerAccountName.startsWith(prefix))) {
            return "아이디는 google_, naver_, kakao_ 로 시작할 수 없습니다.";
        }

        // 영문, 숫자, 언더스코어만 사용
        if (!/^[A-Za-z0-9_]+$/.test(accountName)) {
            return "아이디는 영문, 숫자, 언더스코어(_)만 사용 가능합니다.";
        }

        // ✅ 영문 1개 이상 & 숫자 1개 이상 반드시 포함
        if (!/(?=.*[A-Za-z])(?=.*\d)/.test(accountName)) {
            return "아이디는 영문과 숫자를 각각 1자 이상 포함해야 합니다.";
        }

        return "";
    };

    const validatePassword = (password) => {
        if (!password) return "비밀번호를 입력하세요.";
        if (password.length < 8) return "비밀번호는 최소 8자 이상이어야 합니다.";
        if (password.length > 50) return "비밀번호는 최대 50자까지 가능합니다.";

        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumbers = /\d/.test(password);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

        const validCount = [hasUpperCase, hasLowerCase, hasNumbers, hasSpecialChar].filter(Boolean).length;
        if (validCount < 3) {
            return "비밀번호는 대문자, 소문자, 숫자, 특수문자 중 3가지 이상 포함해야 합니다.";
        }

        return "";
    };

    const validateConfirmPassword = (confirmPassword, password) => {
        if (!confirmPassword) return "비밀번호 확인을 입력하세요.";
        if (confirmPassword !== password) return "비밀번호가 일치하지 않습니다.";
        return "";
    };

    const validateNickname = (nickname) => {
        if (!nickname.trim()) return "닉네임을 입력하세요.";
        if (nickname.length < 2) return "닉네임은 최소 2자 이상이어야 합니다.";
        if (nickname.length > 6) return "닉네임은 최대 6자까지 가능합니다.";

        const nicknameRegex = /^[가-힣a-zA-Z0-9_]+$/;
        if (!nicknameRegex.test(nickname)) {
            return "닉네임은 한글, 영문, 숫자, 언더스코어(_)만 사용 가능합니다.";
        }

        return "";
    };

    const validateEmail = (email) => {
        if (!email.trim()) return "이메일을 입력하세요.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) return "유효한 이메일 주소를 입력하세요.";
        if (email.length > 100) return "이메일은 최대 100자까지 가능합니다.";
        return "";
    };

    const validatePhone = (phone) => {
        if (!phone.trim()) return "전화번호를 입력하세요.";

        // 한국 전화번호 형식: 010-1234-5678 또는 01012345678
        const phoneRegex = /^(010|011|016|017|018|019)-?\d{3,4}-?\d{4}$/;
        if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
            return "올바른 휴대폰 번호 형식을 입력하세요. (예: 010-1234-5678)";
        }

        return "";
    };

    const validateBirth = (birth) => {
        if (!birth) return "생년월일을 선택하세요.";

        const birthDate = new Date(birth);
        const today = new Date();
        const minDate = new Date(today.getFullYear() - 100, today.getMonth(), today.getDate());
        const maxDate = new Date(today.getFullYear() - 14, today.getMonth(), today.getDate());

        if (birthDate >= today) return "생년월일은 오늘 이전 날짜여야 합니다.";
        if (birthDate < minDate) return "생년월일을 다시 확인해주세요.";
        if (birthDate > maxDate) return "만 14세 이상만 가입 가능합니다.";

        return "";
    };

    // 전체 유효성 검증
    const validateForm = (data) => {
        const newErrors = {
            accountName: validateAccountName(data.accountName),
            password: validatePassword(data.password),
            confirmPassword: validateConfirmPassword(data.confirmPassword, data.password),
            nickname: validateNickname(data.nickname),
            email: validateEmail(data.email),
            phone: validatePhone(data.phone),
            birth: validateBirth(data.birth)
        };

        return newErrors;
    };

    // 실시간 유효성 검증
    useEffect(() => {
        const newErrors = validateForm(formData);
        setErrors(newErrors);

        const isFormValid = Object.values(newErrors).every(error => error === '') &&
            formData.gender &&
            Object.values(formData).every(value => value.toString().trim() !== '');

        setIsValid(isFormValid);
    }, [formData]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        // 전화번호 자동 포맷팅
        let formattedValue = value;
        if (name === 'phone') {
            formattedValue = value.replace(/[^\d]/g, '');
            if (formattedValue.length <= 11) {
                if (formattedValue.length > 6) {
                    formattedValue = formattedValue.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
                } else if (formattedValue.length > 3) {
                    formattedValue = formattedValue.replace(/(\d{3})(\d{1,4})/, '$1-$2');
                }
            } else {
                formattedValue = formattedValue.slice(0, 11);
                formattedValue = formattedValue.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
            }
        }

        setFormData({
            ...formData,
            [name]: formattedValue
        });

        if (name === 'accountName') {
            setIsAccountAvailable(0);
        }

        // 터치 상태 업데이트
        setTouched({
            ...touched,
            [name]: true
        });
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched({
            ...touched,
            [name]: true
        });
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (isValid && !isLoading) { // 로딩 중이 아닐 때만 실행
                handleRegister();
            }
        }
    };

    const dispatch = useDispatch();

    const handleRegister = async () => {
        // 이미 처리 중이면 중단
        if (isLoading) return;

        // 모든 필드를 터치된 상태로 설정
        const allTouched = Object.keys(formData).reduce((acc, key) => {
            acc[key] = true;
            return acc;
        }, {});
        setTouched(allTouched);

        // 최종 유효성 검증
        if (!isValid) {
            const firstError = Object.keys(errors).find(key => errors[key]);
            if (firstError) {
                alert(errors[firstError]);
                document.getElementsByName(firstError)[0]?.focus();
            }
            return;
        }

        // 아이디 중복 체크 통과 여부도 확인
        if (isAccountAvailable !== 1) {
            alert("아이디 중복 확인을 완료해 주세요.");
            return;
        }

        setIsLoading(true); // 로딩 시작

        try {
            const { confirmPassword, ...payload } = formData;
            // 전화번호에서 하이픈 제거
            payload.phone = payload.phone.replace(/-/g, '');

            // 1) 회원가입
            const reg = await register(payload);
            if (!reg?.success) {
                alert(reg?.message || "회원가입에 실패했습니다.");
                return;
            }

            // 2) 즉시 로그인 (Login에서 쓰던 코드 그대로)
            try {
                const loginRes = await login({
                    accountName: payload.accountName,
                    password: formData.password,
                });

                localStorage.setItem("token", loginRes.token);

                // 응답 구조: { userInfo: { id, nickname, img } } 가정
                const { id, nickname, img } = loginRes.userInfo;
                dispatch(loginAction({ id, nickname, img }));

                // 3) 축하 페이지로 이동 (닉네임 전달)
                navigate('/welcome', { state: { nickname } });
            } catch (e) {
                console.error(e);
                alert("자동 로그인에 실패했습니다. 로그인 화면으로 이동합니다.");
                navigate('/');
            }

        } catch (error) {
            // 회원가입 단계에서의 에러 처리
            if (error.response?.data?.message) {
                alert(error.response.data.message);
            } else if (error.response?.status === 400) {
                alert("입력한 정보를 다시 확인해주세요.");
            } else if (error.response?.status === 500) {
                alert("서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
            } else {
                alert("회원가입 중 오류가 발생했습니다.");
            }
            console.error(error);

        } finally {
            // 무조건 로딩 종료
            setIsLoading(false);
        }
    };


    // 에러 메시지 표시 함수
    const showError = (fieldName) => {
        return touched[fieldName] && errors[fieldName];
    };
    // 성공 메시지 표시 함수
    const showSuccess = (fieldName) => {
        return touched[fieldName] && !errors[fieldName] && formData[fieldName];
    };

    const handleCheckDuplicate = async () => {
        const accountName = formData.accountName.trim();

        // 0) 미입력 체크
        if (!accountName) {
            setAlertMsg("아이디를 입력해주세요.");
            setAlertOpen(true);
            return;
        }

        // 1) 로컬 유효성 검사(형식) 먼저
        const validationError = validateAccountName(accountName);
        if (validationError) {
            // 형식 불일치 ⇒ 중복 API 호출 금지, 즉시 경고 모달
            setIsAccountAvailable(-1);
            setAlertMsg(validationError || "사용 불가능한 아이디입니다.");
            setAlertOpen(true);
            return;
        }

        // 2) 형식 OK면 서버 중복검사
        setIsLoading(true);
        try {
            const result = await checkDuplicate(accountName);

            if (result.available) {
                setIsAccountAvailable(1);
                setFormData(prev => ({ ...prev, accountName }));
                setSuccessOpen(true);                 // ✅ 성공 모달
            } else {
                setIsAccountAvailable(-1);
                setAlertMsg("이미 사용 중인 아이디입니다. 다른 아이디를 입력하고 다시 확인해주세요.");
                setAlertOpen(true);                   // ✅ 경고 모달
            }
        } catch (e) {
            console.error("중복 확인 오류:", e);
            setIsAccountAvailable(-1);
            setAlertMsg("중복 확인 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
            setAlertOpen(true);                     // ✅ 에러도 경고 모달
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <>
            <div className="register-wrapper">
                <div className="container register-content">
                    <div style={{ marginTop: '0.82rem' }}></div>
                    <div className="row position-relative" style={{ height: '50px' }}>
                        <div className="col-1 d-flex align-items-center register-cursor-point" onClick={goToBack}>
                            <div style={{ position: 'relative', top: '-0.48rem' }}>
                                <SvgBack width="1em" height="1em" color="rgb(105, 105, 105)" />
                            </div>
                        </div>
                        <div
                            className="position-absolute start-50 text-center"
                            style={{ top: '50%', transform: 'translate(-50%, 30%)' }}
                        >
                            <img src={mainLogo} alt="Main Logo" style={{ height: '4em', marginBottom: '0.2rem' }} />
                        </div>
                    </div>
                    <div className="register-box">
                        <div className="row">
                            {/* <div className="col text-center">
                                <h2>회원가입 페이지</h2>
                            </div> */}
                        </div>

                        {/* 아이디 */}
                        <div className="row mb-2" style={{ marginTop: '3.32rem' }}>
                            <div className="col">
                                <div className="input-group">
                                    <input
                                        value={formData.accountName}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        name="accountName"
                                        type="text"
                                        placeholder="아이디 (영문, 숫자, _ 사용 가능)"
                                        className={`form-control ${showError('accountName') || isAccountAvailable === -1
                                            ? 'is-invalid'
                                            : showSuccess('accountName') && isAccountAvailable === 1
                                                ? 'is-valid'
                                                : ''
                                            }`}
                                        disabled={isLoading}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        style={{ fontSize: '0.8rem', padding: '0.2rem 0.5rem', border: '1px solid #ccc' }}
                                        onClick={handleCheckDuplicate}
                                        disabled={
                                            isLoading ||
                                            !formData.accountName.trim() ||
                                            !!validateAccountName(formData.accountName)   // ❗형식 불일치면 비활성화
                                        }
                                    >
                                        중복확인
                                    </button>

                                </div>

                                {/* 메시지 표시 */}
                                {showError('accountName') && (
                                    <div className="invalid-feedback d-block">{errors.accountName}</div>
                                )}

                                {!showError('accountName') && formData.accountName && (
                                    <>
                                        {isAccountAvailable === 1 && (
                                            <div className="valid-feedback d-block">사용 가능한 아이디입니다.</div>
                                        )}
                                        {isAccountAvailable === 0 && (
                                            <div className="invalid-feedback d-block">중복 확인이 필요합니다.</div>
                                        )}
                                        {isAccountAvailable === -1 && (
                                            <div className="invalid-feedback d-block">이미 사용 중인 아이디입니다.</div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>

                        {/* 비밀번호 */}
                        <div className="row mb-2">
                            <div className="col">
                                <input
                                    value={formData.password}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    name="password"
                                    type="password"
                                    placeholder="비밀번호 (8자 이상, 대소문자/숫자/특수문자 중 3종 조합)"
                                    className={`form-control ${showError('password') ? 'is-invalid' : showSuccess('password') ? 'is-valid' : ''}`}
                                    disabled={isLoading}
                                />
                                {showError('password') && (
                                    <div className="invalid-feedback d-block">{errors.password}</div>
                                )}
                                {showSuccess('password') && (
                                    <div className="valid-feedback d-block">안전한 비밀번호입니다.</div>
                                )}
                            </div>
                        </div>

                        {/* 비밀번호 확인 */}
                        <div className="row mb-2">
                            <div className="col">
                                <input
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    name="confirmPassword"
                                    type="password"
                                    placeholder="비밀번호 확인"
                                    className={`form-control ${showError('confirmPassword') ? 'is-invalid' : showSuccess('confirmPassword') ? 'is-valid' : ''}`}
                                    disabled={isLoading}
                                />
                                {showError('confirmPassword') && (
                                    <div className="invalid-feedback d-block">{errors.confirmPassword}</div>
                                )}
                                {showSuccess('confirmPassword') && (
                                    <div className="valid-feedback d-block">비밀번호가 일치합니다.</div>
                                )}
                            </div>
                        </div>

                        {/* 닉네임 */}
                        <div className="row mb-2">
                            <div className="col">
                                <input
                                    value={formData.nickname}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    name="nickname"
                                    type="text"
                                    placeholder="닉네임 (2-10자, 한글/영문/숫자/_)"
                                    className={`form-control ${showError('nickname') ? 'is-invalid' : showSuccess('nickname') ? 'is-valid' : ''}`}
                                    disabled={isLoading}
                                />
                                {showError('nickname') && (
                                    <div className="invalid-feedback d-block">{errors.nickname}</div>
                                )}
                                {showSuccess('nickname') && (
                                    <div className="valid-feedback d-block">사용 가능한 닉네임입니다.</div>
                                )}
                            </div>
                        </div>

                        {/* 성별 라디오 */}
                        <div className="row mb-2">
                            <div className="col-4 ps-4 d-flex align-items-center">
                                성별
                            </div>
                            <div className="col-4">
                                <label className="d-flex align-items-center">
                                    <input
                                        checked={formData.gender === 'M'}
                                        type="radio"
                                        name="gender"
                                        value="M"
                                        className="me-2"
                                        onChange={handleChange}
                                        disabled={isLoading}
                                    />
                                    남성
                                </label>
                            </div>
                            <div className="col-4">
                                <label className="d-flex align-items-center">
                                    <input
                                        checked={formData.gender === 'F'}
                                        type="radio"
                                        name="gender"
                                        value="F"
                                        className="me-2"
                                        onChange={handleChange}
                                        disabled={isLoading}
                                    />
                                    여성
                                </label>
                            </div>
                        </div>

                        {/* 생년월일 */}
                        <div className="row mb-2">
                            <div className="col">
                                <input
                                    value={formData.birth}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    name="birth"
                                    type="date"
                                    style={{ fontSize: '0.8rem' }}
                                    className={`form-control ${showError('birth') ? 'is-invalid' : showSuccess('birth') ? 'is-valid' : ''}`}
                                    disabled={isLoading}
                                />
                                {showError('birth') && (
                                    <div className="invalid-feedback d-block">{errors.birth}</div>
                                )}
                                {showSuccess('birth') && (
                                    <div className="valid-feedback d-block"></div>
                                )}
                            </div>
                        </div>

                        {/* 이메일 */}
                        <div className="row mb-2">
                            <div className="col">
                                <input
                                    value={formData.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    name="email"
                                    type="email"
                                    placeholder="이메일 (example@domain.com)"
                                    className={`form-control ${showError('email') ? 'is-invalid' : showSuccess('email') ? 'is-valid' : ''}`}
                                    disabled={isLoading}
                                />
                                {showError('email') && (
                                    <div className="invalid-feedback d-block">{errors.email}</div>
                                )}
                                {showSuccess('email') && (
                                    <div className="valid-feedback d-block"></div>
                                )}
                            </div>
                        </div>

                        {/* 전화번호 */}
                        <div className="row mb-3">
                            <div className="col">
                                <input
                                    onKeyDown={handleKeyDown}
                                    value={formData.phone}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    name="phone"
                                    type="tel"
                                    placeholder="휴대폰 번호 (010-1234-5678)"
                                    className={`form-control ${showError('phone') ? 'is-invalid' : showSuccess('phone') ? 'is-valid' : ''}`}
                                    disabled={isLoading}
                                />
                                {showError('phone') && (
                                    <div className="invalid-feedback d-block">{errors.phone}</div>
                                )}
                                {showSuccess('phone') && (
                                    <div className="valid-feedback d-block"></div>
                                )}
                            </div>
                        </div>

                        <div className="row">
                            <div className="col text-center">
                                <button
                                    className={`register-button fw-bold ${(!isValid || isLoading || !(isAccountAvailable == 1)) ? 'opacity-50' : ''}`}
                                    onClick={handleRegister}
                                    style={{ marginBottom: '1rem' }}
                                    disabled={!isValid || isLoading || !isAccountAvailable}
                                >
                                    {isLoading ? '처리중...' : '회원가입'}
                                </button>
                            </div>
                        </div>

                        {/* {!isValid && Object.values(touched).some(Boolean) && (
                            <div className="row mt-2">
                                <div className="col text-center">
                                    <small className="text-muted">모든 필드를 올바르게 입력해주세요.</small>
                                </div>
                            </div>
                        )} */}
                    </div>
                </div>
            </div>
            <SuccessModal
                isOpen={successOpen}
                onClose={() => setSuccessOpen(false)}
                title="사용 가능한 아이디"
                message="좋아요! 이 아이디를 사용할 수 있어요."
            />

            <AlertModal
                isOpen={alertOpen}
                onClose={() => setAlertOpen(false)}
                title="이미 사용 중인 아이디"
                message={alertMsg || "형식 또는 중복 문제로 사용할 수 없습니다."}
            />
        </>
    );
}
import { useState, useEffect } from "react";
import mainLogo from "../../assets/newLogo3.png";
import "../css/EditUserInfo.css";
import SvgBack from "../icons/back";
import usePageService from "../service/pageService";
import useUserService from "../service/userService";
import { useNavigate } from "react-router-dom";
import CommonGoalHeader from "../../domains/goal/commons/components/CommonGoalHeader";

export default function EditUserInfo() {
    const [formData, setFormData] = useState({
        accountName: '',
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: '',
        nickname: '',
        gender: 'M',
        email: '',
        phone: '',
        birth: ''
    });

    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();
    const { updateUserProfile, getUserInfo } = useUserService();
    const { goToBack } = usePageService();

    // 기존 사용자 정보 불러오기
    useEffect(() => {
        const loadUserInfo = async () => {
            try {
                const response = await getUserInfo();
                if (response.result) {
                    const userInfo = response.result;
                    setFormData({
                        accountName: userInfo.accountName || '',
                        currentPassword: '',
                        newPassword: '',
                        confirmNewPassword: '',
                        nickname: userInfo.nickname || '',
                        gender: userInfo.gender || 'M',
                        email: userInfo.email || '',
                        phone: userInfo.phone || '',
                        birth: userInfo.birth || ''
                    });
                }
            } catch (error) {
                console.error("사용자 정보 불러오기 실패:", error);
                alert("사용자 정보를 불러오는데 실패했습니다.");
            } finally {
                setIsLoading(false);
            }
        };

        loadUserInfo();
    }, []);

    const updateInfo = async () => {
        // 유효성 검증
        if (!validateForm()) {
            return;
        }

        try {
            const { confirmNewPassword, ...payload } = formData;

            // 비밀번호 변경하지 않는 경우 관련 필드 제거
            if (!formData.newPassword) {
                delete payload.currentPassword;
                delete payload.newPassword;
            }

            const json = await updateUserProfile(payload);

            if (json.success) {
                alert(json.message);
                navigate('/'); // 이전 페이지로 이동
            }
        } catch (error) {
            if (error.response?.data?.message) {
                alert(error.response.data.message);
            } else {
                alert("정보 수정 중 오류가 발생했습니다.");
            }
            console.error(error);
        }
    }

    const isSocialAccount = () => {
        const prefixes = ["google_", "kakao_", "naver_"];
        const id = formData.accountName.toLowerCase();
        return prefixes.some(prefix => id.startsWith(prefix));
    };

    const validateForm = () => {
        const newErrors = {};

        // 닉네임 검증
        if (!formData.nickname.trim()) {
            newErrors.nickname = '닉네임을 입력해주세요.';
        } else if (formData.nickname.length < 2 || formData.nickname.length > 10) {
            newErrors.nickname = '닉네임은 2~10자 사이여야 합니다.';
        }

        // 이메일 검증
        if (!formData.email.trim()) {
            newErrors.email = '이메일을 입력해주세요.';
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                newErrors.email = '올바른 이메일 형식을 입력해주세요.';
            }
        }

        // 전화번호 검증
        if (formData.phone.trim()) {
            const phoneRegex = /^010-\d{4}-\d{4}$/;
            if (!phoneRegex.test(formData.phone)) {
                newErrors.phone = '전화번호는 010-0000-0000 형식으로 입력해주세요.';
            }
        } else if (!isSocialAccount()) {
            newErrors.phone = '전화번호를 입력해주세요.';
        }

        // 생년월일 검증
        if (formData.birth) {
            const birthDate = new Date(formData.birth);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            if (age < 14 || age > 100) {
                newErrors.birth = '올바른 생년월일을 입력해주세요.';
            }
        } else if (!isSocialAccount()) {
            newErrors.birth = '생년월일을 선택해주세요.';
        }

        // 비밀번호 검증 (새 비밀번호를 입력한 경우에만)
        if (!isSocialAccount() && formData.newPassword) {
            if (!formData.currentPassword.trim()) {
                newErrors.currentPassword = '현재 비밀번호를 입력해주세요.';
            }

            if (formData.newPassword.length < 4 || formData.newPassword.length > 20) {
                newErrors.newPassword = '새 비밀번호는 4~20자 사이여야 합니다.';
            }

            if (formData.newPassword !== formData.confirmNewPassword) {
                newErrors.confirmNewPassword = '새 비밀번호가 일치하지 않습니다.';
            }
        }

        if (isSocialAccount()) {
            delete newErrors.currentPassword;
            delete newErrors.newPassword;
            delete newErrors.confirmNewPassword;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        let finalValue = value;

        if (name === 'phone') {
            const onlyDigits = value.replace(/[^\d]/g, '');
            const sliced = onlyDigits.slice(0, 11);

            if (sliced.length > 7) {
                finalValue = `${sliced.slice(0, 3)}-${sliced.slice(3, 7)}-${sliced.slice(7)}`;
            } else if (sliced.length > 3) {
                finalValue = `${sliced.slice(0, 3)}-${sliced.slice(3)}`;
            } else {
                finalValue = sliced;
            }
        }

        setFormData({
            ...formData,
            [name]: finalValue
        });

        // 실시간 검증 (해당 필드의 에러 제거)
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleUpdate();
        }
    };

    const handleUpdate = async () => {
        if (!validateForm()) {
            alert("입력한 정보를 확인해주세요.");
            return;
        }

        try {
            const { confirmNewPassword, ...payload } = formData;

            // 비밀번호 변경 안 하면 관련 필드 제거
            if (!formData.newPassword) {
                delete payload.currentPassword;
                delete payload.newPassword;
            }

            // 소셜 계정이어도 accountName은 유지
            const formDataToSend = new FormData();
            Object.keys(payload).forEach(key => {
                if (payload[key] !== null && payload[key] !== undefined) {
                    formDataToSend.append(key, payload[key]);
                }
            });

            const token = localStorage.getItem('token');
            if (!token) {
                alert('인증 토큰을 찾을 수 없습니다. 다시 로그인해주세요.');
                return;
            }

            const json = await updateUserProfile(formDataToSend, token);

            if (json.success) {
                alert(json.message);
                navigate('/');
            }
        } catch (error) {
            alert(error.response?.data?.message || "정보 수정 중 오류가 발생했습니다.");
            console.error(error);
        }
    };


    if (isLoading) {
        return (
            <div className="editUserInfo-wrapper">
                <div className="container editUserInfo-content">
                    <div className="text-center" style={{ marginTop: '2rem' }}>
                        <p>정보를 불러오는 중...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>

            <div className="container px-0">
                <CommonGoalHeader title="정보 수정" />
            </div>
            <div className="editUserInfo-wrapper">
                <div className="container editUserInfo-content">
                    <div style={{ marginTop: '0.82rem' }}></div>
                    {/* <div className="row position-relative" style={{ height: '50px' }}>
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
                    </div> */}

                    <div className="editUserInfo-box">
                        <div style={{ textAlign: "center", marginTop: '2.22rem'  }}>
                            <img
                                src={mainLogo}
                                alt="Main Logo"
                                style={{ height: "4em", marginBottom: "0.2rem" }}
                            />
                        </div>
                        <div className="row">
                            {/* <div className="col text-center">
                                <h2>정보 수정</h2>
                            </div> */}
                        </div>

                        {!isSocialAccount() ? (
                            <>
                                {/* 아이디 (수정 불가) */}
                                <div className="row" style={{ marginTop: '2.22rem' }}>
                                    <div className="col">
                                        <input
                                            value={formData.accountName}
                                            name="accountName"
                                            type="text"
                                            placeholder="아이디"
                                            className="form-control editUserInfo-readonly"
                                            readOnly
                                        />
                                        <small className="text-muted ms-1">
                                            <span className="required">*</span>
                                            <span> 아이디는 변경할 수 없습니다.</span>
                                        </small>
                                    </div>
                                </div>

                                {/* 현재 비밀번호 */}
                                <div className="row">
                                    <div className="col">
                                        <input
                                            value={formData.currentPassword}
                                            onChange={handleChange}
                                            name="currentPassword"
                                            type="password"
                                            placeholder="현재 비밀번호 (비밀번호 변경시에만 입력)"
                                            className={`form-control ${errors.currentPassword ? 'is-invalid' : ''}`}
                                        />
                                        {errors.currentPassword && <p className="text-danger small ms-1">{errors.currentPassword}</p>}
                                    </div>
                                </div>

                                {/* 새 비밀번호 */}
                                <div className="row">
                                    <div className="col">
                                        <input
                                            value={formData.newPassword}
                                            onChange={handleChange}
                                            name="newPassword"
                                            type="password"
                                            placeholder="새 비밀번호 (변경하지 않으려면 비워두세요)"
                                            className={`form-control ${errors.newPassword ? 'is-invalid' : ''}`}
                                        />
                                        {errors.newPassword && <p className="text-danger small ms-1">{errors.newPassword}</p>}
                                    </div>
                                </div>

                                {/* 새 비밀번호 확인 */}
                                {formData.newPassword && (
                                    <div className="row">
                                        <div className="col">
                                            <input
                                                value={formData.confirmNewPassword}
                                                onChange={handleChange}
                                                name="confirmNewPassword"
                                                type="password"
                                                placeholder="새 비밀번호 확인"
                                                className={`form-control ${errors.confirmNewPassword ? 'is-invalid' : ''}`}
                                            />
                                            {errors.confirmNewPassword && <p className="text-danger small ms-1">{errors.confirmNewPassword}</p>}
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <>
                                {/* 소셜 계정이면 hidden input으로 데이터 유지 */}
                                <input type="hidden" name="accountName" value={formData.accountName} />
                            </>
                        )}


                        {/* 닉네임 */}
                        <div className="row">
                            <div className="col">
                                <input
                                    value={formData.nickname}
                                    onChange={handleChange}
                                    name="nickname"
                                    type="text"
                                    placeholder="닉네임"
                                    className={`form-control ${errors.nickname ? 'is-invalid' : ''}`}
                                />
                                {errors.nickname && <p className="text-danger small ms-1">{errors.nickname}</p>}
                            </div>
                        </div>

                        {/* 성별 라디오 */}
                        <div className="row">
                            <div className="col-4 ps-4">
                                성별
                            </div>
                            <div className="col-4">
                                <label>
                                    <input
                                        checked={formData.gender === 'M'}
                                        type="radio"
                                        name="gender"
                                        value="M"
                                        className="me-1"
                                        onChange={handleChange}
                                    /> 남성
                                </label>
                            </div>
                            <div className="col-4">
                                <label>
                                    <input
                                        checked={formData.gender === 'F'}
                                        type="radio"
                                        name="gender"
                                        value="F"
                                        className="me-1"
                                        onChange={handleChange}
                                    /> 여성
                                </label>
                            </div>
                        </div>

                        {/* 생년월일 */}
                        <div className="row">
                            <div className="col">
                                <input
                                    value={formData.birth}
                                    onChange={handleChange}
                                    name="birth"
                                    type="date"
                                    className={`form-control ${errors.birth ? 'is-invalid' : ''}`}
                                />
                                {errors.birth && <p className="text-danger small ms-1">{errors.birth}</p>}
                            </div>
                        </div>

                        {/* 이메일 */}
                        <div className="row">
                            <div className="col">
                                <input
                                    value={formData.email}
                                    onChange={handleChange}
                                    name="email"
                                    type="email"
                                    placeholder="이메일"
                                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                />
                                {errors.email && <p className="text-danger small ms-1">{errors.email}</p>}
                            </div>
                        </div>

                        {/* 전화번호 */}
                        <div className="row">
                            <div className="col">
                                <input
                                    onKeyDown={handleKeyDown}
                                    value={formData.phone}
                                    onChange={handleChange}
                                    name="phone"
                                    type="text"
                                    placeholder="전화번호"
                                    className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                                />
                                {errors.phone && <p className="text-danger small ms-1">{errors.phone}</p>}
                            </div>
                        </div>

                        <div className="row">
                            <div className="col text-center">
                                <button className="editUserInfo-button fw-bold" onClick={handleUpdate}>
                                    정보 수정
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
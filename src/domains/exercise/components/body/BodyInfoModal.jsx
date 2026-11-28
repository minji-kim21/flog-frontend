import { useEffect, useState, useRef } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import "react-datepicker/dist/react-datepicker.css";
import { useNavigate } from "react-router-dom";
import useInfoService from "../../service/infoService";
import { jwtDecode } from "jwt-decode";
import "bootstrap";
import '../../css/body/BodyInfoModal.css'

export default function BodyInfoModal({ show, onHide, userId, setBodyInfo, triggerRef, onDataUpdate }) {

    const infoService = useInfoService();
    const navigate = useNavigate();
    const modalRef = useRef(null);
    const bsModal = useRef(null); // Bootstrap 모달 인스턴스를 저장할 ref

    const [formData, setFormData] = useState({
        recordDate: new Date(),
        weight: "",
        fat: "",
        muscle: ""
    });

    // 1. 모달 인스턴스 생성 및 이벤트 리스너 등록 (컴포넌트 마운트 시 한 번만)
    useEffect(() => {
        // handleHidden 함수를 useEffect 스코프 내에서 정의
        const handleHidden = () => {
            const backdrops = document.querySelectorAll('.modal-backdrop');
            backdrops.forEach(backdrop => backdrop.remove());
            onHide(); // 부모 컴포넌트의 상태 업데이트
            if (triggerRef.current) {
                triggerRef.current.focus(); // 트리거 버튼으로 포커스 이동
            }
        };

        if (modalRef.current) {
            bsModal.current = new bootstrap.Modal(modalRef.current);

            modalRef.current.addEventListener('hidden.bs.modal', handleHidden);
        }

        // 컴포넌트 언마운트 시 이벤트 리스너 제거
        return () => {
            if (modalRef.current) {
                modalRef.current.removeEventListener('hidden.bs.modal', handleHidden);
            }
        };
    }, [onHide, triggerRef]); // onHide와 triggerRef는 의존성 배열에 포함되어야 합니다.

    // 2. show prop 변경에 따라 모달 표시/숨김 제어
    useEffect(() => {
        if (bsModal.current) {
            if (show) {
                bsModal.current.show();
            } else {
                bsModal.current.hide();
            }
        }
    }, [show]); // show prop이 변경될 때마다 실행

    // 3. 모달이 열릴 때 formData 초기화
    useEffect(() => {
        if (show) {
            setFormData({
                recordDate: new Date(),
                weight: "",
                fat: "",
                muscle: ""
            });
        }
    }, [show]); // show prop이 변경될 때마다 실행

    // 달력 날짜 변환해서 받기
    const formatDate = (date) => {
        return date.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).replace(/\. /g, '-').replace(/\.$/, '');
    };

    // handle 관련
    const handleChange = (e) => {
        const { name, value } = e.target;
        const regex = /^\d*(\.\d{0,1})?$/;
        if (regex.test(value) || value === "") {
            setFormData({ ...formData, [name]: value });
        }
    };

    // 날짜
    const formatDateForApi = (date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    };

    const handleSubmit = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                alert("로그인이 필요합니다.");
                navigate("/");
                return;
            }

            // 숫자/날짜 변환
            const payload = {
                recordDate: formatDateForApi(formData.recordDate),
                weight: formData.weight === "" ? null : Number(formData.weight),
                fat: formData.fat === "" ? null : Number(formData.fat),
                muscle: formData.muscle === "" ? null : Number(formData.muscle),
                // userId: 토큰 기반이라면 보내지 않기
            };

            const inputResult = await infoService.inputBodyInfo(payload);

            if (inputResult.result === "success") {
                alert("정보 등록이 완료되었습니다.");
                if (bsModal.current) bsModal.current.hide();

            //     const bodyRes = await infoService.getBodyInfo(); // 인자 없이 호출
            //         if (bodyRes.result === "success"){
            //             setBodyInfo(bodyRes.bodyInfo);
            //         } else {
            //             setBodyInfo(null);
            //         }
            //         if(onDataUpdate){
            //             onDataUpdate();
            //         }
            // } else {
            //     alert("정보 등록에 실패했습니다.");
            // }
                await Promise.all([
                    // MyBodyInfo 업데이트
                    (async () => {
                        try {
                            const bodyRes = await infoService.getBodyInfo();
                            if (bodyRes.result === "success") {
                                setBodyInfo(bodyRes.bodyInfo);
                            } else {
                                setBodyInfo(null);
                            }
                        } catch (error) {
                            console.error("MyBodyInfo 업데이트 실패:", error);
                            setBodyInfo(null);
                        }
                    })(),
                    
                    // 차트 데이터 업데이트 트리거
                    (async () => {
                        if (onDataUpdate) {
                            onDataUpdate();
                        }
                    })()
                ]);
                
            } else {
                alert("정보 등록에 실패했습니다.");
            }
        } catch (error) {
            console.error("신체정보 입력 중 에러 발생:", error);
        }
    };

    // const handleSubmit = async() => {
    //     try{
    //         const token = localStorage.getItem("token");
    //         if(!token){
    //             alert("로그인이 필요합니다.");
    //             navigate("/");
    //             return;
    //         }

    //         const decoded = jwtDecode(token);
    //         const currentUserId = decoded.sub;

    //         const dataToSend = {...formData, userId: currentUserId};

    //         const inputResult = await infoService.inputBodyInfo(dataToSend);

    //         if (inputResult.result === 'success') {
    //             alert("정보 등록이 완료되었습니다.");

    //             // 모달 인스턴스를 직접 숨김 (onHide는 hidden.bs.modal 이벤트에서 호출됨)
    //             if (bsModal.current) {
    //                 bsModal.current.hide();
    //             }

    //             const bodyRes = await infoService.getBodyInfo();
    //             if(bodyRes.result === "success"){
    //                 setBodyInfo(bodyRes.bodyInfo);
    //             } else{
    //                 setBodyInfo(null);
    //             }
    //         } else {
    //             alert("정보 등록에 실패했습니다.");
    //         }
    //     } catch(error){
    //         console.error("신체정보 입력 중 에러 발생:", error);
    //     }
    // };

    return(
        <div className="modal fade modal-slide-up" id="slideUpModal" tabIndex="-1" aria-hidden="true" ref={modalRef}>
            <div className="modal-dialog modal-fullscreen" style={{minWidth:'375px', maxWidth: '425px', margin: '0 auto'}}>
                <div className="modal-content">
                    <div className="modal-header">
                        <h6 className="modal-title">신체기록 추가</h6>
                        <button type="button" className="btn-close" onClick={() => {
                            if (bsModal.current) {
                                bsModal.current.hide();
                            }
                            onHide();
                        }}></button>
                    </div>
                    <div className="modal-body">
                        <div className="row">
                            <div className="col">
                                <div className="row">
                                    <div className="col">
                                        <Calendar
                                        onChange={(date) => setFormData({ ...formData, recordDate: date })} className="body-custom-calendar"
                                        value={formData.recordDate} calendarType="gregory" prev2Label={null} next2Label={null}
                                        locale="ko-KR" formatDay={(locale, date) => date.getDate().toString()}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col mt-3">
                                <div className="row">
                                    <div className="col gry-text">기록날짜</div>
                                    <div className="col text-end">
                                        {formatDate(formData.recordDate)}
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col mt-3">
                                        <div className="row">
                                            <div className="col gry-text">몸무게</div>
                                            <div className="col-auto text-end">
                                                <input type="number" step={0.01} className="modal-input text-end"
                                                       onChange={handleChange} name="weight" value={formData.weight}/>
                                                <span>kg</span>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                                <div className="row">
                                    <div className="col mt-3">
                                        <div className="row">
                                            <div className="col gry-text">체지방</div>
                                            <div className="col-auto text-end">
                                                <input type="number" step={0.01} className="modal-input text-end"
                                                       onChange={handleChange} name="fat" value={formData.fat}/>
                                                <span className="ms-1">%</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col mt-3">
                                        <div className="row">
                                            <div className="col gry-text">골격근량</div>
                                            <div className="col-auto text-end">
                                                <input type="number" step={0.01} className="modal-input text-end"
                                                       onChange={handleChange} name="muscle" value={formData.muscle}/>
                                                <span>kg</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col">
                                        <div className="info-notice">
                                            <div className="info-notice-icon">
                                                <i className="fa-solid fa-lightbulb"></i>
                                            </div>
                                            <p className="info-notice-text">
                                                각 정보들은 소수점 첫째자리까지 기록됩니다.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col mt-3">
                                        <button className="body-info-modal-upload-btn w-100" onClick={handleSubmit}>업로드</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
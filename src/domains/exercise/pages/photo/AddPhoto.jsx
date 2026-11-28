import useExPageService from "../../service/exPageService";
import usePageService from ".././../../../commons/service/pageService"
import "../../css/Photo/AddPhoto.css"
import { formatTimeForDisplay, formatDate, getCurrentTimeString } from "../../utils/datetimeUtils";
import { useEffect, useRef, useState } from "react";
import usePhotoService from "../../service/photoService";
import SuccessModal from "../../components/commons/SuccessModal";
import AlertModal from "../../components/commons/AlertModal";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../../redux/authSlice.js";
import SessionTimeoutModal from "../../components/commons/SessionTimeoutModal.jsx";

export default function AddPhoto(){


    const fileInputRef = useRef(null);
    const [isOn, setIsOn] = useState("");
    const [isSuccessModalOpen, setSuccessModalOpen] = useState(false);
    const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
    const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
    const pageService = usePageService();
    const dispatch = useDispatch();

    const handleSessionModalClose = () => {
        dispatch(logoutAction());
        pageService.goToHome();
    };

    const checkAuthToken = () => {
        const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
        if (!token) {
            setIsSessionModalOpen(true);
            return false;
        }
        return true;
    };

    useEffect(() => {
        if (!checkAuthToken()) return;
    }, []);


    const [modalContent, setModalContent] = useState({
        title: '',
        message: ''
    })


    const showAlertModal = (title, message) => {
        setModalContent({ title, message });
        setIsAlertModalOpen(true);
    }




    const {goToBack} = usePageService();
    const {goToPhotoMain} = useExPageService()
    const userPhotoService = usePhotoService();


    const someDate = new Date();
    const someTimeString = getCurrentTimeString(someDate);


    const formattedDate = formatDate(someDate);
    const formattedTime = formatTimeForDisplay(someTimeString);


    const [previewImage, setPreviewImage] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [formData, setFormData] = useState({
        // 이미지는 파일 자체라서 formData에 저장하지 않는다고 함
        // image: '',
        description: '',
        isPublic: true
    });
    // 이미지 수정
    const [croppedImage, setCroppedImage] = useState(null);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);


    const handleToggle = (e) => {
        const checked = e.target.checked;
        // setIsOn(checked);
        setFormData((prevFormData) => ({
            ...prevFormData,
            isPublic: checked
        }))
    };


    const handlePlusIconClick = () => {
        fileInputRef.current.click();
    }


    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if(file){
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result);
            };
            reader.readAsDataURL(file);
        } else {
            setSelectedFile(null);
            setPreviewImage(null);
        }
    }


    const handleDataChange = (e) => {
        const {name, value} = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }


    const handleUpload = async () => {
        if (!checkAuthToken()) return;
        if (!formData.description || formData.description.trim() === '') {
            showAlertModal('알림', '설명을 입력해주세요');
            return;
        }

        if (!selectedFile) {
            showAlertModal('알림', '업로드할 파일을 선택해주세요');
            return;
        }

        try {
            const photoData = formData;
            await userPhotoService.addExercisePhoto(selectedFile, photoData);
            setSuccessModalOpen(true);
        } catch (error) {
            if (error.response && error.response.status === 401) {
                setIsSessionModalOpen(true);
            } else {
                const isProfanityError = error.response && error.response.status === 400 && error.response.data?.message?.includes('부적절한');
                if (isProfanityError) {
                    showAlertModal('등록 실패', '욕설이 포함된 내용은 등록할 수 없습니다.');
                } else {
                    // 그 외 다른 서버 에러 처리
                    showAlertModal('업로드 에러', '사진 업로드 중 오류가 발생했습니다.');
                }
            }
        }
    };


    const handleCloseAndNavigate = () => {
        setSuccessModalOpen(false);
        goToPhotoMain();
    };


    return(
        <>
            <div className="container px-4">
                {/* 헤더 */}
                <div className="ex-add-photo-header">
                    <button type='button' className='ex-add-photo-back-btn' onClick={goToBack}>
                        <i className="fa-solid fa-chevron-left me-2"></i>
                        <span>뒤로가기</span>
                    </button>
                </div>


                <div className="ex-add-photo-content">
                    {/* 페이지 제목 */}
                    <div className="ex-add-photo-title-section">
                        <h3 className="ex-add-photo-title">사진 업로드</h3>
                    </div>


                    {/* 이미지 섹션 */}
                    <div className="ex-add-photo-image-section">
                        <input
                            type="file"
                            accept="image/*"
                            ref={fileInputRef}
                            style={{display: "none"}}
                            onChange={handleFileChange}
                        />


                        <div className="ex-add-photo-image-container" onClick={handlePlusIconClick}>
                            {previewImage ? (
                                <img
                                    src={previewImage}
                                    className="ex-add-photo-image"
                                    alt="미리보기"
                                />
                            ) : (
                                <div className="ex-add-photo-placeholder">
                                    <i className="fa-solid fa-camera"></i>
                                    <span>클릭하여 사진 선택</span>
                                </div>
                            )}
                            {previewImage && (
                                <div className="ex-add-photo-image-overlay">
                                    <i className="fa-solid fa-camera"></i>
                                    <span>클릭하여 이미지 변경</span>
                                </div>
                            )}
                        </div>
                    </div>


                    {/* 날짜 및 공개 설정 */}
                    <div className="ex-add-photo-form-group">
                        <div className="ex-add-photo-info-row">
                            <div className="ex-add-photo-date-info">
                                <i className="fa-regular fa-calendar ex-add-photo-calendar-icon me-2"></i>
                                {formattedDate}
                            </div>
                        </div>
                    </div>


                    <div className="ex-add-photo-checkbox-wrapper">
                        <input
                            className="ex-add-photo-checkbox"
                            type="checkbox"
                            id="isPublic"
                            checked={formData.isPublic}
                            onChange={handleToggle}
                        />
                        <label className="ex-add-photo-checkbox-label" htmlFor="isPublic">
                            <i className="fa-solid fa-globe me-2"></i>
                            전체 공개
                        </label>
                    </div>
                    <small className="ex-add-photo-help-text d-flex align-items-center">
                        <i className="fa-solid fa-asterisk ex-edit-photo-asterisk"></i>
                        체크 시 다른 사용자들도 이 사진을 볼 수 있습니다
                    </small>


                    {/* 설명 입력 */}
                    <div className="ex-add-photo-form-group">
                        <label htmlFor="description" className="ex-add-photo-label">설명</label>
                        <textarea
                            className="ex-add-photo-textarea ex-detailPhoto-description"
                            id="description"
                            rows="6"
                            placeholder="사진에 대한 설명을 입력해주세요..."
                            name="description"
                            value={formData.description}
                            onChange={handleDataChange}
                        ></textarea>
                    </div>


                    {/* 버튼 영역 */}
                    <div className="ex-add-photo-buttons">
                        <button className="ex-add-photo-btn ex-add-photo-btn-primary" onClick={handleUpload}>
                            <i className="fa-solid fa-upload me-2"></i>
                            업로드
                        </button>
                        <button className="ex-add-photo-btn ex-add-photo-btn-secondary" onClick={goToPhotoMain}>
                            <i className="fa-solid fa-xmark me-2"></i>
                            취소
                        </button>
                    </div>
                </div>
            </div>


            <SuccessModal
                isOpen={isSuccessModalOpen}
                onClose={handleCloseAndNavigate}
                title="업로드 성공"
                message="파일이 정상적으로 업로드 되었습니다"
            />


            <AlertModal
                isOpen={isAlertModalOpen}
                onClose={() => setIsAlertModalOpen(false)}
                title={modalContent.title}
                message={modalContent.message}
            />
            <SessionTimeoutModal isOpen={isSessionModalOpen} onClose={handleSessionModalClose} />
        </>
    )
}


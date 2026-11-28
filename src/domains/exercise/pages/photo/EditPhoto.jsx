import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import usePhotoService from "../../service/photoService";
import usePageService from "../../../../commons/service/pageService";
import useExPageService from "../../service/exPageService";
import '../../css/Photo/EditPhoto.css'
import baseURL from "../../../../commons/util/apiBaseURL";
import SuccessModal from "../../components/commons/SuccessModal";
import AlertModal from "../../components/commons/AlertModal";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../../redux/authSlice.js";
import SessionTimeoutModal from "../../components/commons/SessionTimeoutModal.jsx";

export default function EditPhoto(){
    const {id} = useParams();
    const [photoInfo, setPhotoInfo] = useState({});
    const [description, setDescription] = useState('');
    const [isPublic, setIsPublic] = useState(false);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const [isAlertModal, setIsAlertModal] = useState(false);
    const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
    const dispatch = useDispatch();

    const photoService = usePhotoService();
    const { goToBack, goToHome } = usePageService();
    const { goToDetailPhoto } = useExPageService();

    const fileInputRef = useRef(null);

    const handleSessionModalClose = () => {
        dispatch(logoutAction());
        goToHome();
    };

    const checkAuthToken = () => {
        const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
        if (!token) {
            setIsSessionModalOpen(true);
            return false;
        }
        return true;
    };

    // 알림 모달 내용
    const [modalContent, setModalContent] = useState({
        title: '',
        message: ''
    });

    // 알림 모달 띄우기
    const showAlertModal = (title, message) => {
        setModalContent({ title, message });
        setIsAlertModal(true);
    };

    // 이미지 수정
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState('');

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            setSelectedFile(null);
            setPreviewUrl('');
        }
    };
    

    useEffect(() => {
        if (!checkAuthToken()) return;
        const getPhotoInfo = async () => {
            try {
                const res = await photoService.getPhotoDetail(id);
                if(res.result.photoDto){
                    setPhotoInfo(res.result.photoDto);
                    setDescription(res.result.photoDto.description || '');
                    setIsPublic(res.result.photoDto.isPublic);
                }
            } catch (error) {
                if (error.response && error.response.status === 401) {
                    setIsSessionModalOpen(true);
                } else {
                    console.error("사진 정보 불러오기 실패", error);
                }
            }
        }
        getPhotoInfo();
    }, [id]);

    const handleDescriptionChange = (e) => {
        setDescription(e.target.value);
    }

    const handleIsPublicChange = (e) => {
        setIsPublic(e.target.checked);
    }

    const handleEditPhoto = async () => {
        if (!checkAuthToken()) return;
        try {
            if (!description) {
                showAlertModal('알림', '정보를 모두 입력해주세요.');
                return;
            }

            const formData = new FormData();

            // 선택된 이미지가 있을 경우에만 추가
            if (selectedFile) {
                formData.append("image", selectedFile);
            }

            // JSON 형식의 photo 데이터 추가
            const photoData = {
                id: id,
                description: description,
                isPublic: isPublic
            };
            formData.append("data", new Blob([JSON.stringify(photoData)], { type: "application/json" }));

            // FormData를 보내는 새로운 서비스 함수 호출
            const res = await photoService.editExercisePhotoWithImage(formData, id);

            if (res.result === "success") {
                setIsSuccessModalOpen(true);
            } else if (res.error) {
                showAlertModal('수정 실패', res.error);
            } else {
                showAlertModal('오류', '알 수 없는 오류가 발생했습니다');
            }
        } catch (error) {
            if (error.response && error.response.status === 401) {
                setIsSessionModalOpen(true);
            } else {
                const isProfanityError = error.response && error.response.status === 400 && error.response.data?.message?.includes('부적절한');
                if (isProfanityError) {
                    showAlertModal('수정 실패', '욕설이 포함된 내용은 등록할 수 없습니다.');
                } else {
                    console.error("사진 수정 실패", error);
                    showAlertModal('서버 오류', '서버와의 통신 중 오류가 발생했습니다');
                }
            }
        }
    };


    const handleCancel = () => {
        goToBack();
    }

    const handleCloseAndNavigate = () => {
        setIsSuccessModalOpen(false);
        goToBack();
    }

    return (
        <>
            <div className="container px-4">
                {/* 헤더 */}
                <div className="ex-edit-photo-header">
                    <button type='button' className='ex-edit-photo-back-btn' onClick={goToBack}>
                        <i className="fa-solid fa-chevron-left me-2"></i>
                        <span>뒤로가기</span>
                    </button>
                </div>

                <div className="ex-edit-photo-content">
                    {/* 페이지 제목 */}
                    <div className="ex-edit-photo-title-section">
                        <h3 className="ex-edit-photo-title">사진 수정</h3>
                    </div>

                    {/* 이미지 섹션 */}
                    <div className="ex-edit-photo-image-section">
                        <input
                            type="file"
                            accept="image/*"
                            ref={fileInputRef}
                            style={{ display: "none" }}
                            onChange={handleFileChange}
                        />

                        <div className="ex-edit-photo-image-container">
                            {previewUrl ? (
                                <img
                                    src={previewUrl}
                                    className="ex-edit-photo-image"
                                    alt="미리보기"
                                    onClick={() => fileInputRef.current.click()}
                                />
                            ) : (
                                <img
                                    src={`${baseURL}${photoInfo.image}`}
                                    className="ex-edit-photo-image"
                                    alt="기존 이미지"
                                    onClick={() => fileInputRef.current.click()}
                                />
                            )}
                            <div className="ex-edit-photo-image-overlay">
                                <i className="fa-solid fa-camera"></i>
                                <span>클릭하여 이미지 변경</span>
                            </div>
                        </div>
                    </div>

                    {/* 설명 입력 */}
                    <div className="ex-edit-photo-form-group">
                        <label htmlFor="description" className="ex-edit-photo-label">설명</label>
                        <textarea
                            className="ex-edit-photo-textarea ex-detailPhoto-description"
                            id="description"
                            rows="4"
                            placeholder="사진에 대한 설명을 입력해주세요..."
                            value={description}
                            onChange={handleDescriptionChange}
                        ></textarea>
                    </div>

                    {/* 공개 설정 */}
                    <div className="ex-edit-photo-form-group">
                        <div className="ex-edit-photo-checkbox-wrapper">
                            <input
                                className="ex-edit-photo-checkbox"
                                type="checkbox"
                                id="isPublic"
                                checked={isPublic}
                                onChange={handleIsPublicChange}
                            />
                            <label className="ex-edit-photo-checkbox-label" htmlFor="isPublic">
                                <i className="fa-solid fa-globe me-2"></i>
                                전체 공개
                            </label>
                        </div>
                        <small className="ex-edit-photo-help-text d-flex align-items-center">
                            <i className="fa-solid fa-asterisk ex-edit-photo-asterisk"></i>
                            체크 시 다른 사용자들도 이 사진을 볼 수 있습니다
                        </small>
                    </div>

                    {/* 버튼 영역 */}
                    <div className="ex-edit-photo-buttons">
                        <button className="ex-edit-photo-btn ex-edit-photo-btn-primary" onClick={handleEditPhoto}>
                            <i className="fa-solid fa-check me-2"></i>
                            수정 완료
                        </button>
                        <button className="ex-edit-photo-btn ex-edit-photo-btn-secondary" onClick={handleCancel}>
                            <i className="fa-solid fa-xmark me-2"></i>
                            취소
                        </button>
                    </div>
                </div>
            </div>

            <SuccessModal
                isOpen={isSuccessModalOpen}
                onClose={handleCloseAndNavigate}
                title="사진 수정 성공"
                message="사진이 정상적으로 수정 되었습니다"
            />

            <AlertModal
                isOpen={isAlertModal}
                onClose={() => setIsAlertModal(false)}
                title={modalContent.title}
                message={modalContent.message}
            />
            <SessionTimeoutModal isOpen={isSessionModalOpen} onClose={handleSessionModalClose} />
        </>
    )
}
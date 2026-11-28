import { useParams } from "react-router-dom"
import BottomNavigation from "../../../../commons/components/BottomNavigation";
import React, { useEffect, useState } from "react";
import usePhotoService from "../../service/photoService";
import "../../css/Photo/DetailPhoto.css"
import usePageService from "../../../../commons/service/pageService.js";
import DetailPhotoAction from "../../components/photo/DetailPhotoActions.jsx";
import useDateFormat from "../../utils/dateFormat.js";
import PhotoOptionOffcanvas from "../../components/photo/option/PhotoOptionOffcanvas.jsx";
import PhotoCommentOffcanvas from "../../components/photo/option/PhotoCommentOffcanvas.jsx";
import {useSelector, useDispatch} from "react-redux";
import FollowButton from "../../components/photo/FollowButton.jsx";
import useExPageService from "../../service/exPageService.js";
import baseURL from "../../../../commons/util/apiBaseURL.js";
import UserInfoModal from "../../components/follow/UserInfoModal.jsx";
import { logoutAction } from "../../../../redux/authSlice.js";
import SessionTimeoutModal from "../../components/commons/SessionTimeoutModal.jsx";

export default function DetailPhoto(){
    const [commentCount, setCommentCount] = useState(null);

    const {id} = useParams();
    const [photoInfo, setPhotoInfo] = useState({});
    const [userInfo, setUserInfo] = useState({});
    const [isExpanded, setIsExpanded] = useState(false);
    const descriptionMaxLength = 50;

    const [showOffcanvas, setShowOffcanvas] = useState(false);
    const [showCommentOffcanvas, setShowCommentOffcanvas] = useState(false);

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
    const dispatch = useDispatch();

    const photoService = usePhotoService();
    const { goToBack, goToHome } = usePageService();
    const {formatDate} = useDateFormat();
    const {goToPhotoEdit, goToPhotoMain} = useExPageService();
    
    const handleCloseOffcanvas = () => setShowOffcanvas(false);
    const handleShowOffcanvas = () => setShowOffcanvas(true);

    const handleShowCommentOffcanvas = () => setShowCommentOffcanvas(true);
    const handleCloseCommentOffcanvas = () => setShowCommentOffcanvas(false);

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
    
    useEffect(() => {
        if (!checkAuthToken()) return;
        const getInfoItem = async() => {
            try {
                if(!id){
                    return;
                }
                const res = await photoService.getPhotoDetail(id);
                if(res.result.photoDto){
                    setPhotoInfo(res.result.photoDto);
                    console.log(res.result);
                } else {
                    setPhotoInfo({});
                }

                if(res.result.user){
                    setUserInfo(res.result.user)
                } else {
                    setUserInfo({});
                }
            } catch (error){
                if (error.response && error.response.status === 401) {
                    setIsSessionModalOpen(true);
                } else {
                    console.error("사진 목록 조회 실패(DetailPhoto.jsx)", error);
                }
            }
        }

        getInfoItem();
    }, [id])

    // 더보기 클릭 시 호출
    const toggleDescription = () => {
        setIsExpanded(!isExpanded);
    }

    // description 내용 계산
    const displayDescription = photoInfo.description ? (
        (isExpanded || photoInfo.description.length <= descriptionMaxLength 
            ? photoInfo.description
            : photoInfo.description.substring(0, descriptionMaxLength) + '...' )
    ) : ('');

    // '더보기' 버튼을 보여줄지 말지 여부
    const shouldShowReadMore = photoInfo.description && photoInfo.description.length > descriptionMaxLength;

    // 유저 인포 정보
    // 유저 아이디 확인
    const authInfo = useSelector((state) => state.auth);

    const userInfoBox = () => {
        const isAuthor = (authInfo.id === userInfo.id)
        return(
            <div className="col-auto ms-auto p-0">
                {isAuthor ? (
                    <div className="col-auto ex-detailPhoto-option-icon me-2">
                        <i className="fa-solid fa-ellipsis-vertical" onClick={handleShowOffcanvas}></i>
                    </div>
                ) 
                : (
                    // <button className="btn btn-light btn-sm">팔로우</button>
                    <FollowButton targetUserId={userInfo.id} />
                )
                }
            </div>
        )
    }

    const handleEdit = () => {
        if (!id) return;
        goToPhotoEdit(id);
        handleCloseOffcanvas();
    }

    const handleDelete = async () => {
        if (!checkAuthToken()) return;
        try {
            await photoService.deleteExercisePhoto(id);
            goToBack();
        } catch (error) {
            if (error.response && error.response.status === 401) {
                setIsSessionModalOpen(true);
            } else {
                console.error("사진 삭제 실패(DetailPhoto.jsx)", error);
            }
        }
    }

    // 모달 관련 함수들 추가
    const handleUserClick = (userId) => {
        setSelectedUserId(userId);
        setModalOpen(true);
    };

    const handleModalClose = () => {
        setModalOpen(false);
        setSelectedUserId(null);
    };


    return (
        <>
            <div className="container">
                
                {/* 페이지 헤더 */}
                <div className="ex-detailPhoto-wrapper">
                    <div className="ex-detailPhoto-header">
                        <button type='button' className='ex-detailPhoto-back-btn' onClick={goToBack}>
                            <i className="fa-solid fa-chevron-left text-small me-2"></i>
                        </button>
                        <span className="ex-offcanvas-title text-small">피드 탭</span>
                    </div>
                </div>

                <div className="row">
                    <div className="col mt-2">

                        {/* 작성자 정보 */}
                        <div className="row">
                            <div className="col">
                                <div className="row d-flex align-items-center">
                                    <div className="col-auto pe-0 ex-cursor" onClick={() => handleUserClick(userInfo.id)}>
                                        {userInfo.img ? (
                                            <img src={`${baseURL}${userInfo.img}`}
                                                 style={{ width: '2.3rem', height: '2.3rem', objectFit: 'cover'}}
                                                 className="rounded-circle border"/>
                                        ) : (
                                            <i className="fa-solid fa-circle-user ex-detailPhoto-profile"></i>
                                        )}

                                    </div>
                                    <div className="col ps-2 ex-cursor" onClick={() => handleUserClick(userInfo.id)}>
                                        <div className="row">
                                            <div className="col ex-detailPhoto-nickname">
                                                {userInfo.nickname}        
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col ex-detailPhoto-isPublic">
                                                {photoInfo.isPublic ? '전체공개' : '비공개'}
                                            </div>
                                        </div>                                        
                                    </div>

                                    {userInfoBox()}

                                </div>
                            </div>
                        </div>

                        {/* 사진 */}
                        <div className="row">
                            <div className="col my-2">
                                <img src={`${baseURL}${photoInfo.image}`} className="ex-detailPhoto-main-image"/>
                            </div>
                        </div>

                        {/* 팔로우 및 댓글... */}
                        <DetailPhotoAction 
                            photoInfo={photoInfo.id}
                            onCommentIconClick={handleShowCommentOffcanvas} 
                            commentCount={commentCount}
                            onCommentCountUpdate={setCommentCount}
                        />

                        {/* 사진내용 */}
                        <div className="row">
                            <div className="col text-dark ex-detailPhoto-description">
                                {/* {photoInfo.description} */}
                                {displayDescription}
                                {shouldShowReadMore && (
                                    <em className="ex-DetailPhoto-readMore" onClick={toggleDescription} style={{color: 'rgb(105, 105, 105)'}}>
                                        {isExpanded ? '간략히': '더보기'}
                                    </em>
                                )}
                            </div>
                        </div>
                        <div className="row">
                            <div className="col ex-detailPhoto-isPublic mt-2">
                                {formatDate(photoInfo.createdAt)}
                            </div>
                        </div>
                    </div>

                </div>


                <BottomNavigation/>
            </div>

            <PhotoOptionOffcanvas show={showOffcanvas} handleClose={handleCloseOffcanvas} onEdit={handleEdit} onDelete={handleDelete} />
            <PhotoCommentOffcanvas
                show={showCommentOffcanvas} 
                handleClose={handleCloseCommentOffcanvas} 
                photoId={photoInfo.id} // ✨ photoInfo.id를 photoId prop으로 전달
                onCommentCountChange={setCommentCount}
            />

            {/* 사용자 정보 모달 */}
            <UserInfoModal
                isOpen={modalOpen}
                onClose={handleModalClose}
                userId={selectedUserId}
            />
            <SessionTimeoutModal isOpen={isSessionModalOpen} onClose={handleSessionModalClose} />
        </>
    )
}
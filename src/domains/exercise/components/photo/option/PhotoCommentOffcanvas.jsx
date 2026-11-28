import { useEffect, useState } from "react";
import usePhotoService from "../../../service/photoService";
import { Offcanvas } from "react-bootstrap";
import "../../../css/Photo/option/photoCommentOffcanvas.css";
import "../../../css/exerciseCommons/ExFont.css";
import { useSelector } from "react-redux";
import useDateFormat from "../../../utils/dateFormat";
import { useEnterKeyHandler } from "../../../utils/enterKeyHandler";
import baseURL from "../../../../../commons/util/apiBaseURL";
import AlertModal from "../../commons/AlertModal"; // AlertModal 임포트

export default function PhotoCommentOffcanvas({ show, handleClose, photoId, onCommentCountChange }) {

    const [inputComment, setInputComment] = useState('');
    const [commentList, setCommentList] = useState([]);
    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editedContent, setEditedContent] = useState('');

    // AlertModal 상태 추가
    const [alertModal, setAlertModal] = useState({
        show: false,
        title: '',
        message: ''
    });

    const photoService = usePhotoService();
    const { formatDate } = useDateFormat();

    // 모달을 쉽게 띄우기 위한 헬퍼 함수
    const showAlert = (title, message) => {
        setAlertModal({ show: true, title, message });
    };

    const getCommentList = async () => {
        if (photoId && show) {
            try {
                const res = await photoService.getPhotoCommentList(photoId);
                if (res.result) {
                    setCommentList(res.result);
                    if (onCommentCountChange) {
                        onCommentCountChange(res.result.length);
                    }
                } else {
                    setCommentList([]);
                    if (onCommentCountChange) {
                        onCommentCountChange(0);
                    }
                }
            } catch (error) {
                console.error("댓글 목록 조회 실패(PhotoCommentOffcanvas.jsx)", error);
            }
        }
    }

    useEffect(() => {
        getCommentList();
    }, [photoId, show])

    const handleSubmitComment = async () => {
        if (inputComment.trim() === '') {
            showAlert("알림", "댓글 내용을 입력해주세요.");
            return;
        }

        try {
            const res = await photoService.writeComment(photoId, inputComment)
            if (res.result) {
                setInputComment('');
                getCommentList();
            }
        } catch (error) {
            // 욕설 에러 처리
            if (error.response && error.response.status === 400) {
                showAlert('등록 실패', '욕설이 포함된 내용은 등록할 수 없습니다.');
            } else {
                console.error("댓글 작성중 오류 발생", error);
                showAlert('오류', '댓글 작성 중 오류가 발생했습니다.');
            }
        }
    }

    const handleUpdateComment = async (commentId) => {
        if (editedContent.trim() === '') {
            showAlert("알림", "댓글 내용을 입력해주세요.");
            return;
        }
        try {
            const res = await photoService.updateComment(commentId, editedContent);
            if (res.result === "success") {
                setEditingCommentId(null);
                getCommentList();
            }
        } catch (error) {
            // 욕설 에러 처리 (더 구체적인 조건)
            const isProfanityError = error.response && error.response.status === 400 && error.response.data?.message?.includes('부적절한');
            if (isProfanityError) {
                showAlert('수정 실패', '욕설이 포함된 내용은 등록할 수 없습니다.');
            } else {
                console.error("handleUpdateComment 에러", error);
                showAlert('오류', "댓글 수정 중 오류가 발생했습니다.");
            }
        }
    }

    const handleDeleteComment = async (commentId) => {
        if (window.confirm("이 댓글을 삭제하시겠습니까?")) {
            try {
                const res = await photoService.deleteComment(commentId);
                if (res.result === "success") {
                    showAlert("삭제 완료", "댓글이 삭제되었습니다.");
                    getCommentList();
                }
            } catch (error) {
                showAlert('오류', "댓글 삭제 중 오류가 발생했습니다.");
                console.error("handleDeleteComment 에러", error);
            }
        }
    }

    const handleEnter = useEnterKeyHandler(handleSubmitComment);
    const authInfo = useSelector((state) => state.auth);

    const commentBox = commentList.map((comment, idx) => {
        const isAuthor = (authInfo.id === comment.user.id);
        const isEditing = editingCommentId === comment.commentDto.id;

        return (
            <div className="row mb-2" key={idx}>
                <div className="col">
                    <div className="row d-flex align-items-center">
                        <div className="col-auto ex-default-color pe-0">
                            {comment.user.img ? (
                                <img src={`${baseURL}${comment.user.img}`}
                                    style={{ width: '2.3rem', height: '2.3rem', objectFit: 'cover' }}
                                    className="rounded-circle border mx-1" />
                            ) : (
                                <i className="fa-solid fa-circle-user ex-detailPhoto-profile"></i>
                            )}
                        </div>
                        <div className="col">
                            <div className="row">
                                <div className="col ex-sm-font">
                                    <span className="me-2 fw-bold">{comment.user.nickname}</span>
                                    <span>{formatDate(comment.commentDto.createdAt)}</span>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col">
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            className="form-control form-control-sm"
                                            value={editedContent}
                                            onChange={(e) => setEditedContent(e.target.value)}
                                        />
                                    ) : (
                                        comment.commentDto.content
                                    )}
                                </div>
                            </div>
                        </div>
                        {isAuthor && (
                            <div className="col-auto text-end">
                                {isEditing ? (
                                    <>
                                        <button className="btn btn-light btn-sm me-1" onClick={() => handleUpdateComment(comment.commentDto.id)}>저장</button>
                                        <button className="btn btn-light btn-sm" onClick={() => setEditingCommentId(null)}>취소</button>
                                    </>
                                ) : (
                                    <>
                                        <button className="btn btn-light btn-sm me-1" onClick={() => { setEditingCommentId(comment.commentDto.id); setEditedContent(comment.commentDto.content); }}>수정</button>
                                        <button className="btn btn-light btn-sm" onClick={() => handleDeleteComment(comment.commentDto.id)}>삭제</button>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        )
    });

    return (
        <>
            <Offcanvas show={show} onHide={handleClose} placement="bottom" className="ex-photoCommentOff-wrapper"
                style={{ minWidth: '375px', maxWidth: '425px', margin: '0 auto', height: '80%' }}>
                <Offcanvas.Body>
                    <p className="text-center text-muted">댓글 목록</p>
                    <div className="row">
                        <div className="col mb-5">
                            {commentList.length > 0 ? (
                                commentBox
                            ) : (
                                <div className="text-center text-muted" style={{ marginTop: '10rem' }}>
                                    <h5>아직 작성된 댓글이 없습니다.</h5>
                                    <p>첫 댓글을 남겨보세요!</p>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="row">
                        <div className="col fixed-bottom bg-white py-2" style={{ minWidth: '375px', maxWidth: '425px', margin: '0 auto' }}>
                            <input className="form-control" placeholder="댓글을 입력하세요..." onKeyDown={handleEnter}
                                name="content" value={inputComment} onChange={(e) => setInputComment(e.target.value)} />
                        </div>
                    </div>
                </Offcanvas.Body>
            </Offcanvas>

            {/* AlertModal 추가 */}
            <AlertModal
                isOpen={alertModal.show}
                onClose={() => setAlertModal({ ...alertModal, show: false })}
                title={alertModal.title}
                message={alertModal.message}
            />
        </>
    )
}

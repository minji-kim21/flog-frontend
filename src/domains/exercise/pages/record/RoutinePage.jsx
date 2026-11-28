import React, { useEffect, useState } from "react";
import useRoutineService from "../../service/routineService";
import "../../css/routinePage/RoutinePage.css"
import useExPageService from "../../service/exPageService";
import AddPlusButton from "../../components/AddPlusButton.jsx";
import DeleteModal from "../../components/commons/DeleteModal.jsx";
import AlertModal from "../../components/commons/AlertModal.jsx";
import SuccessModal from "../../components/commons/SuccessModal.jsx";
import { message } from "antd";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../../redux/authSlice.js";
import SessionTimeoutModal from "../../components/commons/SessionTimeoutModal.jsx";
import usePageService from "../../../../commons/service/pageService.js";
import { useNavigate } from "react-router-dom";

function RoutineElement({rt, onDelete, onEditClick}){
    const [isExpanded, setIsExpanded] = useState(false);

    const toggleExpanded = () => {
        setIsExpanded(!isExpanded);
    };

    return(
        <div className="routine-manage-card">
            <div className="routine-manage-header">
                <div className="routine-manage-icon">
                    <i className="fa-solid fa-dumbbell"></i>
                </div>
                <div className="routine-manage-info">
                    <h6 className="routine-manage-title">{rt.routineName}</h6>
                    <span className="routine-manage-count">{rt.exercises ? rt.exercises.length : 0}개 운동</span>
                </div>
            </div>

            {rt.exercises && rt.exercises.length > 0 ? (
                <div className="routine-manage-preview">
                    {(isExpanded ? rt.exercises : rt.exercises.slice(0, 4)).map((exercise, index) => (
                        <div key={index} className="routine-exercise-item">
                            <span className="routine-exercise-name">{exercise.exerciseName}</span>
                            <span className="routine-exercise-badge">{exercise.sector}</span>
                        </div>
                    ))}
                    {rt.exercises.length > 4 && (
                        <div className="routine-exercise-more-info" onClick={toggleExpanded} style={{cursor: 'pointer'}}>
                            {isExpanded ? (
                                <span>
                                    접기
                                </span>
                            ) : (
                                <span>+{rt.exercises.length - 4}개 더</span>
                            )}

                        </div>
                    )}
                </div>
            ) : (
                <div className="routine-manage-no-exercises">
                    <i className="fa-solid fa-circle-exclamation me-2"></i>
                    등록된 운동이 없습니다
                </div>
            )}

            <div className="routine-manage-actions">
                <button className="routine-action-btn routine-edit-btn" onClick={() => onEditClick(rt.id || rt.routineId)}>
                    편집
                </button>
                <button className="routine-action-btn routine-use-btn" onClick={() => onDelete(rt.id || rt.routineId)}>
                    삭제
                </button>
            </div>
        </div>
    )
}

export default function RoutinePage(){

    const [routineList, setRoutineList] = useState([]);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [routineIdToDelete, setRoutineIdToDelete] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState({
        title: "",
        message: ""
    });
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const [successContent, setSuccessContent] = useState({
        title: "",
        message: ""
    });

    const pageService = usePageService();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const routineService = useRoutineService();
    const {goToAddRoutine} = useExPageService();

    const handleModalClose = () => {
        dispatch(logoutAction());
        pageService.goToHome();
    };

    // 알림 모달 함수
    const showAlertModal = (title, message) => {
        setIsAlertModalOpen(true);
        setModalContent({ title, message });
    };

    // 성공 모달 함수
    const showSuccessModal = (title, message) => {
        setIsSuccessModalOpen(true);
        setSuccessContent({ title, message });
    };

    const getMyRoutine = async() => {
        try{
            const json = await routineService.getMyRoutineList();
            setRoutineList(json);
        } catch (err){
            if (err.response && err.response.status === 401) {
                setIsModalOpen(true);
            } else {
                console.error("루틴 정보 불러오기 에러", err);
                showAlertModal("알림", "루틴 정보를 불러오는 중 오류가 발생했습니다.");
            }
        }
    }

    useEffect(() => {
        getMyRoutine();
    }, []);

    const handleDeleteRoutine = (id) => {
        setRoutineIdToDelete(id);
        setDeleteModalOpen(true);
    }

    const handleEditButtonClick = (routineId) => {
        navigate(`/exercise/edit-routine/${routineId}`);
    };

    const handleFinalDeleteConfirm = async() => {
        try{
            if (!routineIdToDelete)
                return;

            const res = await routineService.deleteRoutine(routineIdToDelete);
            if (res.result === "success") {
                showSuccessModal("완료", "루틴이 삭제되었습니다.");
                setRoutineList(prev => prev.filter(routine => (routine.id || routine.routineId) !== routineIdToDelete));
                setDeleteModalOpen(false);
            } else {
                showAlertModal("오류", "루틴 삭제에 실패했습니다.");
                setDeleteModalOpen(false);
            }
        } catch (error) {
            if (error.response && error.response.status === 401) {
                setIsModalOpen(true);
            } else {
                console.error("루틴 삭제 실패:", error);
                showAlertModal("오류", "루틴 삭제 중 오류가 발생했습니다.");
            }
            setDeleteModalOpen(false);
        } finally {
            setRoutineIdToDelete(null); // 사용한 ID 상태 초기화
        }
    };

    const handleAddButtonClick = () => {
        {goToAddRoutine()}
    };

    const routineListElement = routineList.map(routine =>
        <RoutineElement
            key={`${routine.id ? routine.id : routine.routineId}`}
            rt={routine}
            onDelete={handleDeleteRoutine}
            onEditClick={handleEditButtonClick}
        />)


    return(
        <>
            <div className="container px-3">
                {/* 페이지 헤더 */}
                {routineList.length > 0 && (
                    <div className="routine-page-header">
                        <div className="routine-header-info">
                            <h4 className="routine-page-title">나의 루틴</h4>
                            <p className="routine-page-subtitle">
                                저장된 운동 루틴을 관리하고 활용해보세요
                            </p>
                        </div>

                        <div className="routine-stats">
                            <div className="routine-stat-item">
                                <span className="routine-stat-number">{routineList.length}</span>
                                <span className="routine-stat-label">등록된 루틴</span>
                            </div>
                            <div className="routine-stat-item">
                            <span className="routine-stat-number">
                                {routineList.reduce((sum, routine) => sum + (routine.exercises ? routine.exercises.length : 0), 0)}
                            </span>
                                <span className="routine-stat-label">총 운동 수</span>
                            </div>
                        </div>

                    </div>
                )}

                <div className="routine-content">
                    {
                        routineList.length > 0 ?
                            <div className="routine-list-container">
                                {routineListElement}
                            </div>
                            :
                            <div className="routine-empty-state">
                                <div className="routine-empty-icon">
                                    <i className="fa-solid fa-ghost"></i>
                                </div>
                                <h6 className="routine-empty-title">아직 루틴이 없어요</h6>
                                <p className="routine-empty-text">
                                    첫 번째 운동 루틴을 만들어보세요!<br/>
                                    자주 하는 운동을 묶어서 쉽게 관리할 수 있어요
                                </p>
                                <button
                                    className="btn btn-primary"
                                    onClick={goToAddRoutine}
                                >
                                    <i className="fa-solid fa-plus me-2"></i>
                                    첫 루틴 만들기
                                </button>
                            </div>
                    }
                </div>

                {routineList.length > 0 && <AddPlusButton onClick={handleAddButtonClick}/>}
            </div>

            <DeleteModal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleFinalDeleteConfirm}
                confirmText="삭제"
                title="루틴 삭제"
                message={
                    <>
                        <div>정말 삭제하시겠습니까?</div>
                        <div>삭제된 루틴은 되돌릴 수 없습니다.</div>
                    </>
                }
            />

            <AlertModal
                isOpen={isAlertModalOpen}
                onClose={() => setIsAlertModalOpen(false)}
                title={modalContent.title}
                message={modalContent.message}
            />

            <SuccessModal
                isOpen={isSuccessModalOpen}
                onClose={() => setIsSuccessModalOpen(false)}
                title={successContent.title}
                message={successContent.message}
            />

            <SessionTimeoutModal isOpen={isModalOpen} onClose={handleModalClose} />
        </>
    )
}
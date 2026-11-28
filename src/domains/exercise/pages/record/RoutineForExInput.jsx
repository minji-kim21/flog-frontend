import React, { useEffect, useState } from "react";
import usePageService from "../../../../commons/service/pageService"
import useRoutineService from "../../service/routineService";
import "../../css/routinePage/RoutinePage.css"
import "../../css/routinePage/RoutineForExInput.css"
import useExPageService from "../../service/exPageService";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../../redux/authSlice.js";
import SessionTimeoutModal from "../../components/commons/SessionTimeoutModal.jsx";

function RoutineElement({rt, onSelectRoutine}){
    return(
        <div className="routine-select-card" onClick={() => onSelectRoutine(rt)}>
            <div className="routine-select-header">
                <div className="routine-select-icon">
                    <i className="fa-solid fa-dumbbell"></i>
                </div>
                <div className="routine-select-info">
                    <h6 className="routine-select-title">{rt.routineName}</h6>
                    <span className="routine-select-count">{rt.exercises ? rt.exercises.length : 0}개 운동</span>
                </div>
                <div className="routine-select-arrow">
                    <i className="fa-solid fa-chevron-right"></i>
                </div>
            </div>

            {rt.exercises && rt.exercises.length > 0 && (
                <div className="routine-select-preview">
                    {rt.exercises.slice(0, 3).map((exercise, index) => (
                        <span key={index} className="routine-exercise-tag">
                            {exercise.exerciseName}
                        </span>
                    ))}
                    {rt.exercises.length > 3 && (
                        <span className="routine-exercise-more">+{rt.exercises.length - 3}</span>
                    )}
                </div>
            )}
        </div>
    )
}

export default function RoutineForExInput(){

    const [routineList, setRoutineList] = useState([]);
    const routineService = useRoutineService();
    const {goToBack} = usePageService();
    const {goToAddRoutine, goToExerciseRecord} = useExPageService();
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const dispatch = useDispatch();

    const handleModalClose = () => {
        dispatch(logoutAction());
        navigate('/');
    };


    useEffect(() => {
        const getMyRoutine = async() => {
            try{
                const json = await routineService.getMyRoutineList();
                setRoutineList(json);
            } catch (err){
                if (err.response && err.response.status === 401) {
                    setIsModalOpen(true);
                } else {
                    console.error("루틴 정보 불러오기 에러", err);
                }
            }
        }
        getMyRoutine();
    }, []);


    // 루틴 선택해서 보내기
    const handleRoutineSelect = (selectedRoutine) => {
        navigate("/exercise/add-ex", {state: {selectedRoutine}});
    };


    const routineListElement = routineList.map(routine =>
        <RoutineElement key={`${routine.id ? routine.id : routine.routineId}`} rt={routine}
                        onSelectRoutine={handleRoutineSelect} />)






    return(
        <>
            <div className="container px-3">
                {/* 페이지 헤더 */}
                <div className="ex-add-exercise-header">
                    <div className="d-flex justify-content-between align-items-center py-3">
                        <button type='button' className='ex-add-exercise-nav-btn' onClick={goToBack}>
                            <i className="fa-solid fa-chevron-left me-2"></i>
                            <span>나의 루틴 관리</span>
                        </button>
                        <button type="button" className="ex-add-exercise-close-btn" onClick={goToExerciseRecord}>
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>


                {routineList.length > 0 && (
                    <div>
                        <div className="ex-routine-page-header">
                            <div className="ex-routine-header-info">
                                <h4 className="ex-routine-page-title">루틴 선택</h4>
                                <p className="ex-routine-page-subtitle">
                                    운동에 사용할 루틴을 선택해주세요
                                </p>
                            </div>
                            <div className="ex-routine-stats">
                                <div className="ex-routine-stat-item">
                                    <span className="ex-routine-stat-number">{routineList.length}</span>
                                    <span className="ex-routine-stat-label">등록된 루틴 수</span>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col text-center">
                                <button className="form-control" onClick={goToAddRoutine}>루틴 추가</button>
                            </div>
                        </div>
                    </div>

                )}

                <div className="routine-select-content">
                    {
                        routineList.length > 0 ?
                            <div className="routine-select-list">
                                {routineListElement}
                            </div>
                            :
                            // <div className="routine-select-empty">
                            //     <div className="routine-empty-icon">
                            //         <i className="fa-solid fa-ghost"></i>
                            //     </div>
                            //     <h6 className="routine-empty-title">등록된 루틴이 없어요</h6>
                            //     <p className="routine-empty-text">
                            //         첫 번째 운동 루틴을 만들어보세요!
                            //     </p>
                            //     <button
                            //         className="btn routine-empty-goToAdd-btn btn-sm"
                            //         onClick={goToAddRoutine}
                            //     >
                            //         <i className="fa-solid fa-plus me-2"></i>
                            //         루틴 만들기
                            //     </button>
                            // </div>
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
            </div>
            <SessionTimeoutModal isOpen={isModalOpen} onClose={handleModalClose} />
        </>
    )
}
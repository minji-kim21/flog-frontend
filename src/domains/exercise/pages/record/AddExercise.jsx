import React, { useEffect, useState } from 'react';
import OffcanvasDateTime from "../../components/inputitems/OffCanvasDateTime.jsx";
import OffcanvasExerciseInputGroup from "../../components/inputitems/OffcanvasExerciseInputGroup.jsx";
import { v4 as uuidv4 } from 'uuid';
import useExPageService from '../../service/exPageService.js';
import usePageService from '../../../../commons/service/pageService.js';
import useExerciseService from '../../../exercise/service/exerciseService.js'
import { useLocation } from 'react-router-dom';
import AlertModal from "../../components/commons/AlertModal.jsx"
import SuccessModal from "../../components/commons/SuccessModal.jsx";
import '../../css/record/AddExercise.css'
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../../redux/authSlice.js";
import SessionTimeoutModal from "../../components/commons/SessionTimeoutModal.jsx";

export default function AddExercise() {

    const location = useLocation();
    const exerciseService = useExerciseService();
    const {goToBack, goToHome} = usePageService();
    const {goToRoutineForExInput, goToExerciseRecord} = useExPageService();
    const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
    const dispatch = useDispatch();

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

    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const [successContent, setSuccessContent] = useState({
        title: "",
        message: ''
    });

    const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState({
        title: "",
        message: ""
    });

    const [offcanvasDateAndTime, setOffcanvasDateAndTime] = useState({
        logDate: location.state ?.selectedDate || new Date(),
        logTime: new Date().toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
            timeZone: 'Asia/Seoul'
        })
    });

    const [offcanvasExercises, setOffcanvasExercises] = useState([
        {
            id: uuidv4(),
            exerciseName: "",
            sector: "",
            sets: [{ intensity: "", reps: "" }]
        }
    ]);
    

    // 만약 루틴을 불러왔다면
    useEffect(() => {
        if (!checkAuthToken()) return;
        if(location.state && location.state.selectedRoutine){
            const selectedRoutine = location.state.selectedRoutine
            if(selectedRoutine.exercises && selectedRoutine.exercises.length > 0){
                const newExercises = selectedRoutine.exercises.map(ex => ({
                    id: uuidv4(),
                    exerciseName: ex.exerciseName || "",
                    sector: ex.sector || "",
                    sets: ex.sets && ex.sets.length > 0 ? ex.sets.map(s => ({
                        intensity: s.intensity || "",
                        reps: s.reps || ""
                    })) : [{intensity: "", reps: ""}]
                }));
                setOffcanvasExercises(newExercises);
            } else {
                setOffcanvasExercises([{
                    id: uuidv4(),
                    exerciseName: "",
                    sector: "",
                    sets: [{intensity: "", reps: ""}]
                }])
            }
        }
    },[location.state]);

    const handleLogDateChange = (newDate) => {
        setOffcanvasDateAndTime(prevData => ({ ...prevData, logDate: newDate }));
    };

    const handleLogTimeChange = (newTimeDate) => {
        const newTimeString = newTimeDate.toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
            timeZone: 'Asia/Seoul'
        });
        setOffcanvasDateAndTime(prevData => ({ ...prevData, logTime: newTimeString }));
    };

    const handleExerciseFieldChange = (exerciseId, field, value) => {
        setOffcanvasExercises(prevExercises =>
            prevExercises.map(ex =>
                ex.id === exerciseId ? { ...ex, [field]: value } : ex
            )
        );
    };

    // const handleAddSet = (exerciseId) => {
    //     setOffcanvasExercises(prevExercises =>
    //         prevExercises.map(ex =>
    //             ex.id === exerciseId
    //                 ? { ...ex, sets: [...ex.sets, { intensity: "", reps: "" }] }
    //                 : ex
    //         )
    //     );
    // };
    
    const handleAddSet = (exerciseId, setData = { intensity: "", reps: "" }) => {
        setOffcanvasExercises(prevExercises =>
            prevExercises.map(ex =>
                ex.id === exerciseId
                    ? { ...ex, sets: [...ex.sets, setData] }
                    : ex
            )
        );
    };

    const handleSetChange = (exerciseId, setIndex, field, value) => {
        setOffcanvasExercises(prevExercises =>
            prevExercises.map(ex =>
                ex.id === exerciseId
                    ? {
                        ...ex,
                        sets: ex.sets.map((set, idx) =>
                            idx === setIndex ? { ...set, [field]: value } : set
                        )
                    }
                    : ex
            )
        );
    };

    const handleDeleteSet = (exerciseId, setIndex) => {
        setOffcanvasExercises(prevExercises =>
            prevExercises.map(ex =>
                ex.id === exerciseId
                    ? {
                        ...ex,
                        sets: ex.sets.filter((_, idx) => idx !== setIndex)
                    }
                    : ex
            )
        );
    };

    const handleAddAnotherExercise = () => {
        setOffcanvasExercises(prevExercises => [
            ...prevExercises,
            {
                id: uuidv4(),
                exerciseName: "",
                sector: "",
                sets: [{ intensity: "", reps: "" }]
            }
        ]);
    };

    const handleDeleteExercise = (exerciseIdToDelete) => {
        if (offcanvasExercises.length > 1) {
            setOffcanvasExercises(prevExercises =>
                prevExercises.filter(ex => ex.id !== exerciseIdToDelete)
            );
        } else {
            showAlertModal("알림", "최소 하나의 운동 기록은 있어야 합니다.");
        }
    };

    // 성공 모달
    const showSuccessModal = (title, message) => {
        setIsSuccessModalOpen(true);
        setSuccessContent({ title, message });
    }

    // 알림 모달
    const showAlertModal = (title, message) => {
        setIsAlertModalOpen(true);
        setModalContent({ title, message });
    }

    // '기록 추가' 시 다시 ExerciseRecord 페이지로 돌아가도록 navigate를 사용
    const handleAddRecord = async () => {
        if (!checkAuthToken()) return;
        // 유효성 검사
        const isAllExercisesValid = offcanvasExercises.every(
            exercise => exercise.exerciseName.trim() && exercise.sector.trim()
        );
        
        if (!isAllExercisesValid) {
            showAlertModal("알림", "운동의 이름과 부위를 입력해주세요.");
            return;
        }

        // 세트 정보 유효성 검사
        const isAllSetsValid = offcanvasExercises.every(
            exercise => exercise.sets.every(
                set => set.intensity.trim() && set.reps.trim() && 
                       !isNaN(parseFloat(set.intensity)) && !isNaN(parseInt(set.reps))
            )
        );

        if (!isAllSetsValid) {
            showAlertModal("알림", "모든 세트의 중량과 횟수를 올바르게 입력해주세요.");
            return;
        }

        const recordsToSave = {
            logDate: offcanvasDateAndTime.logDate.toLocaleDateString('ko-KR', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            }).replace(/\. /g, '-').replace(/\.$/, ''),
            logTime: offcanvasDateAndTime.logTime,
            exercises: offcanvasExercises.map(exercise => ({
                exerciseName: exercise.exerciseName,
                sector: exercise.sector,
                sets: exercise.sets.map((set, index) => ({
                    set_number: index + 1,
                    intensity: parseFloat(set.intensity) || 0,
                    reps: parseInt(set.reps) || 0
                }))
            }))
        };

        console.log("최종 저장할 운동 기록들:", recordsToSave);

        try {
            const response = await exerciseService.addExerciseLog(recordsToSave);
            console.log("운동 기록 저장 결과:", response);
            showSuccessModal("저장 완료", "운동 기록이 성공적으로 저장되었습니다!");
        } catch (error) {
            if (error.response && error.response.status === 401) {
                setIsSessionModalOpen(true);
            } else {
                showAlertModal(
                    "알림", 
                    <>
                        <div>운동 기록 저장 중 네트워크 오류가 발생했습니다.</div>
                        <div>잠시 후 다시 시도해 주세요.</div>
                    </>
                );
                console.error("운동 기록 저장 중 오류 발생:", error);
            }
        }
    };

    return (
        <>
            <div className="container px-3 pb-0">
                {/* 페이지 헤더 */}
                <div className="ex-add-exercise-header">
                    <div className="d-flex justify-content-between align-items-center py-3">
                        <button type='button' className='ex-add-exercise-nav-btn' onClick={goToBack}>
                            <i className="fa-solid fa-chevron-left me-2"></i>
                            <span>운동 기록 추가</span>
                        </button>
                        <button type="button" className="ex-add-exercise-close-btn" onClick={goToExerciseRecord}>
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>

                <div className="ex-add-exercise-content">
                    {/* 루틴 불러오기 섹션 */}
                    <div className="ex-add-exercise-section">
                        <div className="ex-add-exercise-routine-card">
                            <button 
                                className="ex-add-exercise-routine-btn w-100"
                                onClick={goToRoutineForExInput}
                            >
                                <div className="d-flex align-items-center justify-content-center">
                                    <i className="fa-solid fa-list-ul me-3"></i>
                                    <div className="text-start">
                                        <div className="ex-add-exercise-routine-title">루틴 불러오기</div>
                                        <div className="ex-add-exercise-routine-subtitle">기존 루틴을 선택하여 빠르게 시작하세요</div>
                                    </div>
                                    <i className="fa-solid fa-chevron-right ms-auto"></i>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* 날짜/시간 섹션 */}
                    <div className="ex-add-exercise-section">
                        <div className="ex-add-exercise-section-header">
                            <h6 className="ex-add-exercise-section-title">
                                <i className="fa-solid fa-calendar-days me-2"></i>
                                운동 일시
                            </h6>
                        </div>
                        <OffcanvasDateTime
                            logDate={offcanvasDateAndTime.logDate}
                            logTime={offcanvasDateAndTime.logTime}
                            handleLogDateChange={handleLogDateChange}
                            handleLogTimeChange={handleLogTimeChange}
                        />
                    </div>

                    {/* 운동 기록 섹션 */}
                    <div className="ex-add-exercise-section">
                        <div className="ex-add-exercise-section-header">
                            <h6 className="ex-add-exercise-section-title">
                                <i className="fa-solid fa-dumbbell me-2"></i>
                                운동 기록
                            </h6>
                        </div>
                        
                        <div className="ex-add-exercise-exercises-container">
                            {offcanvasExercises.map((exercise) => (
                                <div key={exercise.id} className="ex-add-exercise-item-wrapper">
                                    <OffcanvasExerciseInputGroup
                                        exercise={exercise}
                                        onExerciseChange={handleExerciseFieldChange}
                                        onAddSet={handleAddSet}
                                        onDeleteSet={handleDeleteSet}
                                        onDeleteExercise={handleDeleteExercise}
                                        isDeleteExerciseEnabled={offcanvasExercises.length > 1}
                                        onSetChange={handleSetChange}
                                    />
                                </div>
                            ))}

                            {/* 운동 추가 버튼 */}
                            <div className="ex-add-exercise-add-wrapper">
                                <button 
                                    className="ex-add-exercise-add-btn"
                                    onClick={handleAddAnotherExercise}
                                >
                                    <i className="fa-solid fa-plus me-2"></i>
                                    운동 추가하기
                                </button>
                            </div>
                        </div>
                    </div>

                </div>

                {/* 하단 고정 기록 추가 버튼 */}
                <div className="ex-add-exercise-bottom-fixed">
                    <button 
                        className="ex-add-exercise-submit-btn w-100"
                        onClick={handleAddRecord}
                    >
                        <i className="fa-solid fa-check me-2"></i>
                        운동 기록 저장
                    </button>
                </div>
            </div>

            <SuccessModal
                isOpen={isSuccessModalOpen}
                onClose={() => {
                    setIsSuccessModalOpen(false); 
                    goToExerciseRecord();
                }}
                title={successContent.title}
                message={successContent.message}
            />

            <AlertModal
                isOpen={isAlertModalOpen}
                onClose={() => setIsAlertModalOpen(false)}
                title={modalContent.title}
                message={modalContent.message}
            />
            <SessionTimeoutModal isOpen={isSessionModalOpen} onClose={handleSessionModalClose} />
        </>
    );
}
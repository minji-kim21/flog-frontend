import { useEffect, useState } from "react";
import usePageService from "../../../../commons/service/pageService"
import "../../css/routinePage/AddExRoutine.css"
import { v4 as uuidv4 } from 'uuid';
import OffcanvasExerciseNameInput from "../../components/inputitems/OffcanvasExerciseNameInput.jsx";
import OffcanvasSectorInput from "../../components/inputitems/OffcanvasSectorInput.jsx";
import useRoutineService from "../../service/routineService.js";
import AlertModal from "../../components/commons/AlertModal.jsx"
import { message } from "antd";
import SuccessModal from "../../components/commons/SuccessModal.jsx";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../../redux/authSlice.js";
import SessionTimeoutModal from "../../components/commons/SessionTimeoutModal.jsx";

export default function AddExRoutine(){

    const {goToBack, goToHome} = usePageService();
    const routineService = useRoutineService();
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

    useEffect(() => {
        if (!checkAuthToken()) return;
    }, []);

    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const [successContent, setSuccessContent] = useState({
        title: "",
        message: ""
    });

    const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState({
        title: "",
        message: ""
    });

    const [routineName, setRoutineName] = useState("");
    const [routineExercises, setRoutineExercises] = useState([
        {
            id: uuidv4(),
            exerciseName: "",
            sector: ""
        }
    ]);

    // handle
    // 루틴
    const handleRoutineNameChange = (e) => {
        setRoutineName(e.target.value);
    }

    // 운동들
    const handleExerciseFieldChange = (exerciseId, field, value) => {
        setRoutineExercises(prevExercises => prevExercises.map(ex => ex.id === exerciseId ? { ...ex, [field]: value } : ex))
    }

    const handleIndividualInputChange = (exerciseId, e) => {
        const {name, value} = e.target;
        handleExerciseFieldChange(exerciseId, name, value);
    }

    // 운동 추가
    const handleAddAnotherExercise = () => {
        setRoutineExercises(prevExercises => [
            ...prevExercises, // 기존 운동 항목들 유지
            {
                id: uuidv4(), // 새로운 운동 항목에 고유 ID 부여
                exerciseName: "",
                sector: ""
            }
        ]);
    }; 

    // 운동 삭제
    const handleDeleteExercise = (exerciseIdToDelete) => {
        if(routineExercises.length > 1){
            setRoutineExercises(prevExercises => prevExercises.filter(ex => ex.id !== exerciseIdToDelete));
        } else {
            alert("최소 하나의 운동은 있어야 합니다.");
        }
    }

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

    // 루틴 등록 핸들러
    const handleAddRoutine = async () => {
        if (!checkAuthToken()) return;
        // 유효성 검사
        if (!routineName.trim()) {
            showAlertModal("알림", "루틴 이름을 입력해주세요.");
            // alert("루틴 이름을 입력해주세요.");
            return;
        }
        const isAllExercisesValid = routineExercises.every(
            ex => ex.exerciseName.trim() && ex.sector.trim()
        );
        if (!isAllExercisesValid) {
            showAlertModal("알림", "모든 운동의 이름과 부위를 입력해주세요.");
            // alert("모든 운동의 이름과 부위를 입력해주세요.");
            return;
        }

        const routineData = {
            routineName: routineName,
            exercises: routineExercises.map(ex => ({
                exerciseName: ex.exerciseName,
                sector: ex.sector
            }))
        };

        console.log("백엔드로 전송할 루틴 데이터:", routineData);

        try {
            const response = await routineService.addRoutine(routineData);
            if (response && response.success) {
                showSuccessModal("등록 완료", "루틴이 성공적으로 등록되었습니다!");
                // goToBack();
            } else {
                showAlertModal("알림", "루틴 등록에 실패했습니다.");
                // alert(`루틴 등록에 실패했습니다: ${response ? response.message : '알 수 없는 오류'}`);
            }
        } catch (error) {
            if (error.response && error.response.status === 401) {
                setIsSessionModalOpen(true);
            } else {
                showAlertModal(
                    "알림", 
                    <>
                        <div>루틴 등록 중 네트워크 오류가 발생했습니다.</div>
                        <div>잠시 후 다시 시도해 주세요.</div>
                    </>
                );
                console.error("루틴 등록 중 오류 발생:", error);
                alert("루틴 등록 중 네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
            }
        }
    };


    return(
        <>
            <div className="container px-4 pb-5">
                {/* 페이지 헤더 */}
                <div className="row mb-4">
                    <div className="col">
                        <div className="ex-add-routine-header">
                            <h4 className="ex-add-routine-page-title">새 루틴 만들기</h4>
                            <p className="ex-add-routine-page-subtitle">나만의 운동 루틴을 구성해보세요</p>
                        </div>
                    </div>
                </div>

                {/* 루틴 이름 입력 */}
                <div className="row mb-4">
                    <div className="col">
                        <div className="ex-add-routine-input-group">
                            <label className="ex-add-routine-label">
                                <i className="fa-solid fa-dumbbell me-2"></i>루틴 이름
                            </label>
                            <input 
                                className="form-control add-routine-input-title" 
                                placeholder="예: 상체 집중 루틴"
                                value={routineName} 
                                onChange={handleRoutineNameChange} 
                            />
                        </div>
                    </div>
                </div>

                {/* 운동 리스트 */}
                <div className="row mb-5">
                    <div className="col">
                        <div className="ex-add-routine-input-group">
                            <label className="ex-add-routine-label">
                                <i className="fa-solid fa-list me-2"></i>운동 목록
                            </label>
                            
                            <div className="ex-add-routine-exercises-container">
                                {routineExercises.map((exercise, index) => (
                                    <div className="ex-add-routine-card" key={exercise.id}>
                                        <div className="ex-add-routine-card-body">
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <div className="ex-add-routine-exercise-header">
                                                    <span className="ex-add-routine-card-title">
                                                        <i className="fa-solid fa-play me-2"></i>
                                                        운동 {index + 1}
                                                    </span>
                                                </div>
                                                {routineExercises.length > 1 && (
                                                    <div className="ex-add-routine-delete-container">
                                                        <span 
                                                            onClick={() => handleDeleteExercise(exercise.id)}
                                                            className="ex-add-routine-delete-btn"
                                                            title="운동 삭제"
                                                        >
                                                            <i className="fa-solid fa-trash-can"></i>
                                                        </span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="ex-add-routine-inputs">
                                                <OffcanvasExerciseNameInput
                                                    exerciseName={exercise.exerciseName}
                                                    onInputChange={(e) => handleIndividualInputChange(exercise.id, e)}
                                                />
                                                
                                                <OffcanvasSectorInput
                                                    sector={exercise.sector}
                                                    onInputChange={(e) => handleIndividualInputChange(exercise.id, e)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {/* 운동 추가 버튼 */}
                                <div className="ex-add-routine-add-exercise">
                                    <button 
                                        className="ex-add-routine-add-btn"
                                        onClick={handleAddAnotherExercise}
                                        type="button"
                                    >
                                        <i className="fa-solid fa-plus me-2"></i>
                                        운동 추가하기
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 등록 및 취소 하단 */}
                {/* <div className="row">
                    <div className="col text-center">
                        <div className="row">
                            <div className="col" onClick={handleAddRoutine}>
                                루틴 등록
                            </div>
                            <div className="col" onClick={goToBack}>
                                등록 취소
                            </div>
                        </div>
                    </div>
                </div> */}

                {/* 하단 고정 버튼 */}
                <div className="ex-add-routine-bottom-btn d-flex fixed-bottom bg-white" style={{minWidth: "375px", maxWidth: "425px", margin: "0 auto"}}>
                    <button className="btn btn-outline-secondary w-50 ex-add-routine-bottom-btn-cancel" onClick={goToBack}>
                        <i className="fa-solid fa-xmark me-2"></i>
                        등록 취소
                    </button>
                    <button className="btn btn-success w-50 ex-add-routine-bottom-btn-plus" onClick={handleAddRoutine}>
                        <i className="fa-solid fa-check me-2"></i>
                        루틴 등록
                    </button>
                </div>
            </div>

            <SuccessModal
                isOpen={isSuccessModalOpen}
                onClose={() => {
                    setIsSuccessModalOpen(false); 
                    goToBack();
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
    )
}
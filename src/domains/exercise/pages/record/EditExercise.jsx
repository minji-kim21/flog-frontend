import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useExerciseService from "../../service/exerciseService";
import usePageService from "../../../../commons/service/pageService";
import useExPageService from "../../service/exPageService";
import '../../css/exerciseCommons/ExFont.css';
import '../../css/record/EditExercise.css'
import OffcanvasSetInput from "../../components/inputitems/OffcanvasSetInput";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../../redux/authSlice.js";
import SessionTimeoutModal from "../../components/commons/SessionTimeoutModal.jsx";
import AlertModal from "../../components/commons/AlertModal.jsx";
import SuccessModal from "../../components/commons/SuccessModal.jsx";

export default function EditExercise() {
    const { id } = useParams();
    const exerciseService = useExerciseService();
    const { goToBack, goToHome } = usePageService();
    const { goToExerciseRecord } = useExPageService();
    const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
    const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
    const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
    const dispatch = useDispatch();

    const [modalContent, setModalContent] = useState({
        title: "",
        message: ""
    });

    const [successContent, setSuccessContent] = useState({
        title: "",
        message: ""
    });

    const handleSessionModalClose = () => {
        dispatch(logoutAction());
        goToHome();
    };

    // 알림 모달 표시 함수
    const showAlertModal = (title, message) => {
        setModalContent({ title, message });
        setIsAlertModalOpen(true);
    };

    // 성공 모달 표시 함수
    const showSuccessModal = (title, message) => {
        setSuccessContent({ title, message });
        setIsSuccessModalOpen(true);
    };

    const [exerciseData, setExerciseData] = useState({
        id: parseInt(id),
        exerciseName: '',
        sector: '',
        logDate: '',
        logTime: '',
        sets: [{ set_number: 1, intensity: '', reps: '' }]
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchExercise = async () => {
            try {
                const fetchedData = await exerciseService.getExerciseLogById(parseInt(id));
                if (fetchedData) {
                    const setsWithNumbers = fetchedData.sets.map((set, index) => ({
                        ...set,
                        set_number: index + 1
                    }));
                    setExerciseData({ ...fetchedData, sets: setsWithNumbers });
                } else {
                    setError("운동 기록을 찾을 수 없습니다.");
                }
            } catch (err) {
                if (err.response && err.response.status === 401) {
                    setIsSessionModalOpen(true);
                } else {
                    console.error("운동 기록 불러오기 실패:", err);
                    setError("운동 기록을 불러오는 데 실패했습니다.");
                }
            } finally {
                setLoading(false);
            }
        };
        fetchExercise();
    }, [id]);

    const handleExerciseChange = (e) => {
        const { name, value } = e.target;
        setExerciseData(prev => ({ ...prev, [name]: value }));
    };

    const handleSetChange = (setIndex, field, value) => {
        const newSets = exerciseData.sets.map((set, i) => {
            if (i === setIndex) {
                return { ...set, [field]: value };
            }
            return set;
        });
        setExerciseData(prev => ({ ...prev, sets: newSets }));
    };

    const addSet = () => {
        setExerciseData(prev => ({
            ...prev,
            sets: [...prev.sets, { set_number: prev.sets.length + 1, intensity: '', reps: '' }]
        }));
    };

    const removeSet = (setIndex) => {
        setExerciseData(prev => ({
            ...prev,
            sets: prev.sets.filter((_, i) => i !== setIndex).map((set, i) => ({ ...set, set_number: i + 1 }))
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // 유효성 검사
        if (!exerciseData.exerciseName.trim() || !exerciseData.sector.trim()) {
            showAlertModal("알림", "운동 이름과 부위를 입력해주세요.");
            return;
        }

        // 세트 정보 유효성 검사
        const isAllSetsValid = exerciseData.sets.every(
            set => set.intensity.toString().trim() && set.reps.toString().trim() &&
                !isNaN(parseFloat(set.intensity)) && !isNaN(parseInt(set.reps))
        );

        if (!isAllSetsValid) {
            showAlertModal("알림", "모든 세트의 중량과 횟수를 올바르게 입력해주세요.");
            return;
        }

        try {
            const payloadSets = exerciseData.sets.map(set => ({
                ...set,
                intensity: parseFloat(set.intensity) || 0,
                reps: parseInt(set.reps) || 0
            }));

            const payload = {
                ...exerciseData,
                sets: payloadSets,
                isLoggedExercise: true
            };

            await exerciseService.updateExerciseLog(payload);
            showSuccessModal("수정 완료", "운동 기록이 성공적으로 수정되었습니다.");
        } catch (err) {
            if (err.response && err.response.status === 401) {
                setIsSessionModalOpen(true);
            } else {
                console.error("운동 기록 수정 실패:", err);
                showAlertModal("알림", "운동 기록 수정 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
            }
        }
    };

    if (loading) {
        return <p>로딩 중...</p>;
    }

    if (error) {
        return <p>오류: {error}</p>;
    }

    return (
        <>
            <div className="container px-3 pb-0">
                {/* 페이지 헤더 */}
                <div className="ex-edit-exercise-header">
                    <div className="d-flex justify-content-between align-items-center py-3">
                        <button type='button' className='ex-edit-exercise-nav-btn' onClick={goToBack}>
                            <i className="fa-solid fa-chevron-left me-2"></i>
                            <span>운동 기록 수정</span>
                        </button>
                        <button type="button" className="ex-edit-exercise-close-btn" onClick={goToExerciseRecord}>
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </div>

                <div className="ex-edit-exercise-content">
                    {/* 날짜/시간 섹션 */}
                    <div className="ex-edit-exercise-section">
                        <div className="ex-edit-exercise-section-header">
                            <h6 className="ex-edit-exercise-section-title">
                                <i className="fa-solid fa-calendar-days me-2"></i>
                                운동 일시
                            </h6>
                        </div>
                        <div className="d-flex justify-content-between align-items-center py-2">
                            <input className="form-control ex-edit-exercise-readonly me-2" value={exerciseData.logDate} readOnly />
                            <input className="form-control ex-edit-exercise-readonly" value={exerciseData.logTime} readOnly />
                        </div>
                    </div>

                    {/* 운동 기록 섹션 */}
                    <div className="ex-edit-exercise-section">
                        <div className="ex-edit-exercise-section-header">
                            <h6 className="ex-edit-exercise-section-title">
                                <i className="fa-solid fa-dumbbell me-2"></i>
                                운동 기록
                            </h6>
                        </div>

                        <div className="ex-edit-exercise-exercises-container">
                            {/* Single exercise input group */}
                            <div className="ex-edit-exercise-item-wrapper">
                                <div className="ex-exercise-input-card">
                                    <div className="mb-3">
                                        <label htmlFor="exerciseName" className="form-label ex-exercise-input-label">운동 이름</label>
                                        <input
                                            type="text"
                                            className="ex-exercise-input-field"
                                            id="exerciseName"
                                            name="exerciseName"
                                            value={exerciseData.exerciseName}
                                            onChange={handleExerciseChange}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="sector" className="form-label ex-exercise-input-label">운동 부위</label>
                                        <input
                                            type="text"
                                            className="ex-exercise-input-field"
                                            id="sector"
                                            name="sector"
                                            value={exerciseData.sector}
                                            onChange={handleExerciseChange}
                                            required
                                        />
                                    </div>

                                    <div className="ex-exercise-edit-sets-section">
                                        <div className="ex-exercise-edit-sets-header">
                                            <h6 className="ex-exercise-edit-sets-title">
                                                <i className="fa-solid fa-list-ol me-2"></i>
                                                세트 목록
                                            </h6>
                                        </div>
                                        <div className="ex-exercise-edit-sets-container">
                                            {exerciseData.sets.map((set, index) => (
                                                <OffcanvasSetInput
                                                    key={index}
                                                    setNumber={set.set_number}
                                                    intensity={set.intensity}
                                                    reps={set.reps}
                                                    onSetChange={handleSetChange}
                                                    onDeleteSet={removeSet}
                                                    isDeletable={exerciseData.sets.length > 1}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    {/* 세트 추가 버튼 */}
                                    <div className="ex-exercise-add-set-wrapper">
                                        <button
                                            type="button"
                                            className="ex-exercise-add-set-btn"
                                            onClick={addSet}
                                        >
                                            <i className="fa-solid fa-plus me-2"></i>
                                            세트 추가
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 하단 고정 기록 추가 버튼 */}
                <div className="ex-edit-exercise-bottom-fixed">
                    <button
                        type="submit"
                        className="ex-edit-exercise-submit-btn w-100"
                        onClick={handleSubmit}
                    >
                        <i className="fa-solid fa-check me-2"></i>
                        수정 완료
                    </button>
                </div>
            </div>

            {/* 모달들 */}
            <SessionTimeoutModal
                isOpen={isSessionModalOpen}
                onClose={handleSessionModalClose}
            />

            <AlertModal
                isOpen={isAlertModalOpen}
                onClose={() => setIsAlertModalOpen(false)}
                title={modalContent.title}
                message={modalContent.message}
            />

            <SuccessModal
                isOpen={isSuccessModalOpen}
                onClose={() => {
                    setIsSuccessModalOpen(false);
                    goToExerciseRecord();
                }}
                title={successContent.title}
                message={successContent.message}
            />
        </>
    );
}
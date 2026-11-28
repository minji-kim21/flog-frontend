import React from 'react';
import OffcanvasSetInput from './OffcanvasSetInput'; // 세트 컴포넌트 임포트

export default function OffcanvasExerciseInputGroup({
    exercise, // { id, exerciseName, sector, sets }
    onExerciseChange, // (exerciseId, field, value)
    onAddSet, // (exerciseId)
    onDeleteSet, // (exerciseId, setIndex)
    onDeleteExercise, // (exerciseId)
    isDeleteExerciseEnabled, // 운동 삭제 버튼 활성화 여부
    onSetChange // (exerciseId, setIndex, field, value)
}) {

    const handleExerciseFieldChange = (e) => {
        const { name, value } = e.target;
        onExerciseChange(exercise.id, name, value);
    };

    const handleSetChange = (setIndex, field, value) => {
        onSetChange(exercise.id, setIndex, field, value);
    };

    return (
        <div className="ex-exercise-input-card">
            {/* 카드 헤더 */}
            <div className="ex-exercise-input-header">
                <div className="ex-exercise-input-title-section">
                    <h6 className="ex-exercise-input-title">
                        <i className="fa-solid fa-play me-2"></i>
                        운동 기록
                    </h6>
                </div>
                {isDeleteExerciseEnabled && (
                    <button 
                        className="ex-exercise-input-delete-btn"
                        onClick={() => onDeleteExercise(exercise.id)}
                        title="운동 삭제"
                    >
                        <i className="fa-solid fa-trash-can"></i>
                    </button>
                )}
            </div>

            {/* 운동 정보 입력 */}
            <div className="ex-exercise-input-info">
                <div className="ex-exercise-input-group">
                    <label className="ex-exercise-input-label">운동 이름</label>
                    <input
                        type="text"
                        className="ex-exercise-input-field"
                        placeholder="운동 이름"
                        name="exerciseName"
                        value={exercise.exerciseName}
                        onChange={handleExerciseFieldChange}
                    />
                </div>
                
                <div className="ex-exercise-input-group">
                    <label className="ex-exercise-input-label">운동 부위</label>
                    <input
                        list="sectors"
                        className="ex-exercise-input-field"
                        placeholder="운동 부위 입력 또는 선택"
                        name="sector"
                        value={exercise.sector}
                        onChange={handleExerciseFieldChange}
                    />
                    <datalist id="sectors">
                        <option value="가슴" />
                        <option value="등" />
                        <option value="어깨" />
                        <option value="하체" />
                        <option value="복근" />
                        <option value="팔" />
                        <option value="전신" />
                    </datalist>
                </div>
            </div>

            {/* 세트 섹션 */}
            <div className="ex-exercise-sets-section">
                <div className="ex-exercise-sets-header">
                    <h6 className="ex-exercise-sets-title">
                        <i className="fa-solid fa-list-ol me-2"></i>
                        세트 목록
                    </h6>
                    <span className="ex-exercise-sets-count">
                        {exercise.sets.length}세트
                    </span>
                </div>

                <div className="ex-exercise-sets-container">
                    {exercise.sets.map((set, index) => (
                        <div key={index} className="ex-exercise-set-wrapper">
                            <OffcanvasSetInput
                                setNumber={index + 1}
                                intensity={set.intensity}
                                reps={set.reps}
                                onSetChange={handleSetChange}
                                onDeleteSet={(idx) => onDeleteSet(exercise.id, idx)}
                                isDeletable={exercise.sets.length > 1} // 세트가 1개 초과일 때만 삭제 가능
                            />
                        </div>
                    ))}
                </div>

                {/* 세트 추가 버튼 */}
                <div className="ex-exercise-add-set-wrapper">
                    {/* <button 
                        className="ex-exercise-add-set-btn"
                        onClick={() => onAddSet(exercise.id)}
                    >
                        <i className="fa-solid fa-plus me-2"></i>
                        세트 추가
                    </button> */}
                    <button 
                        className="ex-exercise-add-set-btn"
                        onClick={() => {
                            const lastSet = exercise.sets[exercise.sets.length - 1];
                            const newSetData = lastSet && (lastSet.intensity || lastSet.reps) 
                                ? { intensity: lastSet.intensity, reps: lastSet.reps }
                                : { intensity: "", reps: "" };
                            onAddSet(exercise.id, newSetData);
                        }}
                    >
                        <i className="fa-solid fa-plus me-2"></i>
                        세트 추가
                    </button>
                </div>
            </div>
        </div>
    );
}
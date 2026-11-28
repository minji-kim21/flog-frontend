// src/exercise/components/OffcanvasExerciseNameInput.jsx
import React from 'react';

export default function OffcanvasExerciseNameInput({ exerciseName, onInputChange }) {
    return (
        <div className="row">
            <div className="col my-2">
                <input
                    type="text"
                    className="form-control add-routine-input"
                    placeholder="운동 이름"
                    name="exerciseName" // name 속성 추가
                    value={exerciseName}
                    onChange={onInputChange}
                />
            </div>
        </div>
    );
}
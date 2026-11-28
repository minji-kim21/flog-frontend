// src/exercise/components/inputitems/OffcanvasSetInput.jsx
import React from 'react';

export default function OffcanvasSetInput({ setNumber, intensity, reps, onSetChange, onDeleteSet, isDeletable }) {
    const handleIntensityChange = (e) => {
        onSetChange(setNumber - 1, 'intensity', e.target.value);
    };

    const handleRepsChange = (e) => {
        onSetChange(setNumber - 1, 'reps', e.target.value);
    };

    return (
        <div className="row g-2 align-items-center mb-2">
            <div className="col-auto">
                <span className="badge bg-secondary">세트 {setNumber}</span>
            </div>
            <div className="col">
                <input
                    type="number"
                    className="form-control form-control-sm"
                    placeholder="kg/km"
                    value={intensity}
                    onChange={handleIntensityChange}
                />
            </div>
            <div className="col">
                <input
                    type="number"
                    className="form-control form-control-sm"
                    placeholder="반복/시간(분)"
                    value={reps}
                    onChange={handleRepsChange}
                />
            </div>
            <div className="col-auto">
                {isDeletable && (
                    <button className="ex-ExerciseRecord-border-zero" onClick={() => onDeleteSet(setNumber - 1)}>
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                )}
            </div>
        </div>
    );
}
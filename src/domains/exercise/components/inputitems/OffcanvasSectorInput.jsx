// src/exercise/components/OffcanvasSectorInput.jsx
import React from 'react';

export default function OffcanvasSectorInput({ sector, onInputChange }) {
    return (
        <div className="row">
            <div className="col mb-2">
                <input
                    list="sectors"
                    className="form-control add-routine-input"
                    placeholder="운동 부위 입력 또는 선택"
                    name="sector" // name 속성 추가
                    value={sector}
                    onChange={onInputChange}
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
    );
}
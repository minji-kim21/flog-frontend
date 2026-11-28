// src/main/frontend/src/exercise/components/Offcanvas.jsx
import React from 'react';
import '../css/ExOffcanvas.css'; // 오프캔버스 스타일 파일을 임포트

export default function ExOffcanvas({ show, onClose, children }) {
    return (
        <div className={`ex-offcanvas ${show ? 'show' : ''}`}>
            <div className="ex-offcanvas-header">
                <button type='button' className='ex-offcanvas-close-button' onClick={onClose}>
                    <i className="fa-solid fa-chevron-left text-small"></i>
                </button>
                <span className="ex-offcanvas-title text-small mt-2">운동 기록 추가</span>
            </div>
            <div className="ex-offcanvas-body">
                {children}
            </div>
        </div>
    );
}
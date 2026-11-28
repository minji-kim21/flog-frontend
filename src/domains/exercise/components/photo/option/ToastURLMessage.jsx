import React, { useEffect, useRef } from 'react';
import { Toast } from 'bootstrap';

export default function ToastURLMessage({ message, show, onClose }) {
    const toastRef = useRef(null);

    useEffect(() => {
        if (show && toastRef.current) {
            // 매번 새로운 인스턴스 생성 (dispose 문제 방지)
            const toastInstance = new Toast(toastRef.current, {
                autohide: true,
                delay: 2000
            });

            // 이벤트 리스너
            const handleHidden = () => {
                if (onClose) onClose();
            };

            toastRef.current.addEventListener('hidden.bs.toast', handleHidden);

            // 토스트 표시
            toastInstance.show();

            // cleanup
            return () => {
                if (toastRef.current) {
                    toastRef.current.removeEventListener('hidden.bs.toast', handleHidden);
                }
                // dispose는 하지 않음 (자동으로 정리됨)
            };
        }
    }, [show, onClose]);

    return (
        <div className="toast-container position-fixed top-0 start-50 translate-middle-x p-3" style={{ zIndex: 1100 }}>
            <div
                ref={toastRef}
                className="toast bg-white border shadow-sm"
                role="alert"
                aria-live="assertive"
                aria-atomic="true"
            >
                <div className="d-flex">
                    <div className="toast-body">
                        {message}
                    </div>
                    <button
                        type="button"
                        className="btn-close me-2 m-auto"
                        data-bs-dismiss="toast"
                        aria-label="Close"
                    ></button>
                </div>
            </div>
        </div>
    );
}
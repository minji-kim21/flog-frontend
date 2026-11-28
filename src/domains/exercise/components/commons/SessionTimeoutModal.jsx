import '../../css/commons/AlertModal.css';

export default function SessionTimeoutModal({ isOpen, onClose }) {
    if (!isOpen) {
        return null;
    }

    return (
        <div className="ex-alert-modal-backdrop" onClick={onClose}>
            <div className="ex-alert-modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="ex-alert-modal-header">
                    <div className="ex-alert-modal-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                    </div>
                    <h5 className="ex-alert-modal-title">인증 실패</h5>
                </div>
                <div className="ex-alert-modal-body">
                    <p>세션이 만료되었거나 로그인이 필요합니다. 로그인 페이지로 이동합니다.</p>
                </div>
                <div className="ex-alert-modal-footer">
                    <button
                        type="button"
                        className="ex-alert-modal-btn ex-alert-modal-btn-primary"
                        onClick={onClose}
                    >
                        확인
                    </button>
                </div>
            </div>
        </div>
    );
}

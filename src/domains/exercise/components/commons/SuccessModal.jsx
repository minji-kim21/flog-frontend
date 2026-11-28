import '../../css/commons/SuccessModal.css';

export default function SuccessModal({ isOpen, onClose, title, message }) {
    if (!isOpen) {
        return null;
    }

    return (
        <div className="ex-success-modal-backdrop" onClick={onClose}>
            <div className="ex-success-modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="ex-success-modal-header">
                    <div className="ex-success-modal-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    </div>
                    <h5 className="ex-success-modal-title">{title}</h5>
                </div>
                <div className="ex-success-modal-body">
                    <p>{message}</p>
                </div>
                <div className="ex-success-modal-footer">
                    <button
                        type="button"
                        className="ex-success-modal-btn ex-success-modal-btn-primary"
                        onClick={onClose}
                    >
                        확인
                    </button>
                </div>
            </div>
        </div>
    );
}

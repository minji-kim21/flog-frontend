import '../../css/commons/DeleteModal.css';

export default function DeleteModal({ isOpen, onClose, onConfirm, title, message, confirmText }) {
    if (!isOpen) {
        return null;
    }

    return (
        <div className="ex-delete-modal-backdrop" onClick={onClose}>
            <div className="ex-delete-modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="ex-delete-modal-header">
                    <h5 className="ex-delete-modal-title">{title}</h5>
                </div>
                <div className="ex-delete-modal-body">
                    <p>{message}</p>
                </div>
                <div className="ex-delete-modal-footer">
                    <button
                        type="button"
                        className="ex-delete-modal-btn ex-delete-modal-btn-secondary"
                        onClick={onClose}
                    >
                        취소
                    </button>
                    <button
                        type="button"
                        className="ex-delete-modal-btn ex-delete-modal-btn-danger"
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}

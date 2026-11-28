import '../../css/commons/ActionConfirmModal.css';

export default function ActionConfirmModal({ isOpen, onClose, onEditConfirm, onDeleteConfirm, title, message, editButtonText, deleteButtonText, cancelButtonText }) {
    if (!isOpen) {
        return null;
    }

    return (
        <div className="ex-action-confirm-modal-backdrop" onClick={onClose}>
            <div className="ex-action-confirm-modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="ex-action-confirm-modal-header">
                    <h5 className="ex-action-confirm-modal-title">{title}</h5>
                </div>
                <div className="ex-action-confirm-modal-body">
                    <p>{message}</p>
                </div>
                <div className="ex-action-confirm-modal-footer">
                    <div className="ex-action-confirm-modal-top-row">
                        <button
                            type="button"
                            className="ex-action-confirm-modal-btn ex-action-confirm-modal-btn-edit"
                            onClick={onEditConfirm}
                        >
                            {editButtonText}
                        </button>
                        <button
                            type="button"
                            className="ex-action-confirm-modal-btn ex-action-confirm-modal-btn-delete"
                            onClick={onDeleteConfirm}
                        >
                            {deleteButtonText}
                        </button>
                    </div>
                    <button
                        type="button"
                        className="ex-action-confirm-modal-btn ex-action-confirm-modal-btn-secondary ex-action-confirm-modal-btn-full-width"
                        onClick={onClose}
                    >
                        {cancelButtonText}
                    </button>
                </div>
            </div>
        </div>
    );
}

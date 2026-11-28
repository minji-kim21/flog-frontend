import '../../css/follow/UnfollowModal.css'

export default function UnfollowModal({ onConfirm, onCancel }) {
    return (
        <div className="ex-unfollow-modal-backdrop" onClick={onCancel}>
            <div className="ex-unfollow-modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="ex-unfollow-modal-header">
                    <h5 className="ex-unfollow-modal-title">언팔로우 확인</h5>
                </div>
                <div className="ex-unfollow-modal-body">
                    <p>정말로 언팔로우 하시겠습니까?</p>
                </div>
                <div className="ex-unfollow-modal-footer">
                    <button 
                        type="button" 
                        className="ex-unfollow-modal-btn ex-unfollow-modal-btn-secondary" 
                        onClick={onCancel}
                    >
                        취소
                    </button>
                    <button 
                        type="button" 
                        className="ex-unfollow-modal-btn ex-unfollow-modal-btn-danger" 
                        onClick={onConfirm}
                    >
                        언팔로우
                    </button>
                </div>
            </div>
        </div>
    );
}
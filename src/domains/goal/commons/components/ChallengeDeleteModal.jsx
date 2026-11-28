// ChallengeDeleteModal.jsx
import React, { useEffect } from "react";
import "../css/ChallengeDeleteModal.css"; // 아래 CSS 파일
import { createPortal } from "react-dom"; 


export default function ChallengeDeleteModal({
  open,
  onClose,
  onConfirm,
  loading = false,
  title = "챌린지 삭제",
  message = "정말 삭제하시겠어요?",
}) {
  if (!open) return null;

  return createPortal(
    (
      <div className="c-delete-backdrop" onClick={!loading ? onClose : undefined}>
        <div
          className="c-delete-modal"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()} // ✅ backdrop 클릭은 닫기, 모달 내부 클릭은 무시
        >
          <div className="c-delete-header">
            <span className="c-delete-icon">⚠️</span>
            <h6 className="c-delete-title">{title}</h6>
          </div>

          <div className="c-delete-body">{message}</div>

          <div className="c-delete-footer">
            <button
              className="btn btn-light"
              onClick={onClose}
              disabled={loading}
            >
              취소
            </button>
            <button
              className="btn btn-danger"
              onClick={onConfirm}
              disabled={loading}
            >
              {loading ? "삭제 중..." : "삭제"}
            </button>
          </div>
        </div>
      </div>
    ),
    document.body
  );
}
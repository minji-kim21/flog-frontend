import React from "react";
import "../css/ConfirmCModal.css";

export default function ConfirmCModal({ open, onClose, onConfirm }) {
  if (!open) return null;

  return (
    <>
      <div className="c-modal-backdrop" onClick={onClose} />
      <div className="c-modal">
        <h6 className="c-modal-title">챌린지를 개설하시겠습니까?</h6>
        <p className="c-modal-desc">
          새 챌린지 만들기 화면으로 이동합니다<br/>
          함께할 사람들을 모으는 첫걸음이에요!
        </p>
        <div className="c-modal-actions">
          <button className="btn btn-light" onClick={onClose}>취소</button>
          <button className="btn btn-dark" onClick={onConfirm}>개설하기</button>
        </div>
      </div>
    </>
  );
}

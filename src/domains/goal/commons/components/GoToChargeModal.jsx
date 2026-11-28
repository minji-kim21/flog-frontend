// src/commons/components/GoToChargeModal.jsx
import React from "react";
import "../css/GoToChargeModal.css";

export default function GoToChargeModal({
    open,
    onClose,
    onConfirm,               // "충전하러 가기" 클릭
    shortageAmount = 0,      // 부족 금액(원)
    feePoint = 0,            // 예치금(원)
    loading = false,
    disableBackdropClose = true,
}) {
    if (!open) return null;

    const handleBackdrop = () => {
        if (loading) return;
        if (!disableBackdropClose) onClose?.();
    };

  return (
    <>
      <div className="c-feepoint-backdrop" onClick={handleBackdrop} />
      <div className="c-feepoint-modal" role="dialog" aria-modal="true" aria-labelledby="gocharge-title">
        <h6 id="gocharge-title" className="c-feepoint-title">참가비가 부족합니다</h6>

        <div className="c-feepoint-summary">
          <div className="c-feepoint-row">
            <span className="c-feepoint-label">필요한 예치금</span>
            <span className="c-feepoint-value">{feePoint.toLocaleString()}P</span>
          </div>
          <div className="c-feepoint-row">
            <span className="c-feepoint-label">부족한 금액</span>
            <span className="c-feepoint-value" style={{ color: '#dc3545', fontWeight: 700 }}>
              {shortageAmount.toLocaleString()}P
            </span>
          </div>
          <p className="c-feepoint-desc" style={{ marginTop: '.4rem' }}>
            충전 후 결제를 진행할까요?
          </p>
          <div className="c-feepoint-note">
            충전이 완료되면 결제 페이지로 이동하여 참가를 이어갑니다.
          </div>
        </div>

        <div className="c-feepoint-actions">
          <button className="btn c-feepoint-btn-light" onClick={onClose} disabled={loading}>
            닫기
          </button>
          <button
            className="btn c-feepoint-btn-danger"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "처리 중..." : "충전하러 가기"}
          </button>
        </div>
      </div>
    </>
  );
}

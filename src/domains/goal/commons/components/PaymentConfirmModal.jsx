import React from "react";
import "../css/PaymentConfirmModal.css";

export default function PaymentConfirmModal({
  open,
  onClose,
  onConfirm,
  feePoint = 0,                 // 결제(차감) 포인트
  hasEnoughPoints = true,       // 보유 포인트 충분 여부
  shortageAmount = 0,           // 부족 시 충전 금액(원)
  loading = false,              // 확인 버튼 로딩
  disableBackdropClose = true,  // 배경 클릭 닫힘 방지
  note,                         // 하단 안내문(환불/정책 등)
}) {
  if (!open) return null;

  const handleBackdrop = () => {
    if (loading) return;
    if (!disableBackdropClose) onClose?.();
  };

  const title = "결제하시겠습니까?";
  const desc = hasEnoughPoints
    ? `보유 포인트에서 ${feePoint.toLocaleString()}P가 차감됩니다.`
    : `${shortageAmount.toLocaleString()}원을 충전한 후 참가를 진행합니다.`;

  const confirmText = hasEnoughPoints ? "결제하고 참가하기" : "충전 후 참가하기";

  return (
    <>
      <div className="c-payment-backdrop" onClick={handleBackdrop} />
      <div className="c-payment-modal" role="dialog" aria-modal="true" aria-labelledby="c-payment-title">
        <h6 id="c-payment-title" className="c-payment-title">{title}</h6>

        <div className="c-payment-summary">
          <div className="c-payment-row">
            <span className="c-payment-label">결제 내용</span>
            <span className="c-payment-value">
              {hasEnoughPoints ? `${feePoint.toLocaleString()}P 차감` : `${shortageAmount.toLocaleString()}원 충전`}
            </span>
          </div>
          <p className="c-payment-desc">{desc}</p>
          {note && <div className="c-payment-note">{note}</div>}
        </div>

        <div className="c-payment-actions">
          <button className="btn c-payment-btn-light" onClick={onClose} disabled={loading}>
            취소
          </button>
          <button
            className={`btn ${hasEnoughPoints ? "c-payment-btn-dark" : "c-payment-btn-danger"}`}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "처리 중..." : confirmText}
          </button>
        </div>
      </div>
    </>
  );
}

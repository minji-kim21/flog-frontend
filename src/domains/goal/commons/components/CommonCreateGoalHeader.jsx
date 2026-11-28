import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";

function ConfirmLeaveModal({ open, onConfirm, onCancel }) {
    if (!open) return null;

    // 스크롤 잠금 + ESC로 닫기(계속 작성)
    useEffect(() => {
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (e) => { if (e.key === "Escape") onCancel(); };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
    }, [onCancel]);

    const backdrop = {
        position: "fixed", inset: 0,
        background: "rgba(17,17,17,0.45)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 9999
    };
    const text = { margin: "0 0 .9rem 0", color: "#333", lineHeight: 1.5, fontSize: ".96rem" };
    const card = {
        width: "min(92vw, 400px)",
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 12px 28px rgba(0,0,0,.18)",
        padding: "1.1rem 1rem",
        textAlign: "center",
        minHeight: "180px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
    };

    const titleStyle = {
        fontWeight: 600,
        fontSize: "1rem",
        marginBottom: ".5rem",
        color: "#111",
    };

    const descStyle = {
        fontSize: ".9rem",
        color: "#555",
        lineHeight: 1.4,
        marginBottom: "1.2rem",
    };

    const btnRow = {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: ".5rem",
        marginTop: "auto",  // 버튼을 항상 아래로 밀어냄
    };

    const btn = {
        display: "inline-block",
        width: "100%",
        padding: ".6rem .8rem",
        borderRadius: 10,
        border: "1px solid #e5e7eb",
        background: "#fff",
        cursor: "pointer",
    };

    const btnDanger = {
        ...btn,
        background: "#dc3545",
        color: "#fff",
        borderColor: "#dc3545",
    };


    const onBackdropClick = (e) => { if (e.target === e.currentTarget) onCancel(); };

    return createPortal(
        <div style={backdrop} role="alertdialog" aria-modal="true" onClick={onBackdropClick}>
            <div style={card}>
                <div>
                    <p style={titleStyle}>챌린지 개설을 취소하시겠습니까?</p>
                    <p style={descStyle}>
                        새 챌린지 만들기 화면으로 이동합니다.<br />
                        함께할 사람들을 모으는 첫걸음이에요!
                    </p>
                </div>

                <div style={btnRow}>
                    <button type="button" style={btn} onClick={onCancel}>계속작성</button>
                    <button type="button" style={btnDanger} onClick={onConfirm}>뒤로가기</button>
                </div>
            </div>
        </div>,
        document.body
    );
}
ConfirmLeaveModal.propTypes = {
    open: PropTypes.bool.isRequired,
    onConfirm: PropTypes.func.isRequired,
    onCancel: PropTypes.func.isRequired,
};

export default function CommonCreateGoalHeader({ title }) {
    const navigate = useNavigate();
    const [showConfirm, setShowConfirm] = useState(false);

    const handleBackClick = (e) => { e.preventDefault(); setShowConfirm(true); };
    const handleConfirmLeave = () => navigate("/goal/myChallenge");
    const handleCancelLeave = () => setShowConfirm(false);

    const renderTitle = () =>
        typeof title === "string" ? (title.length > 9 ? `${title.slice(0, 7)}...` : title) : title;

    return (
        <>
            <div className="common-goal-detailPhoto-wrapper">
                <div className="common-goal-detailPhoto-header">
                    <button type="button" className="common-goal-detailPhoto-back-btn" onClick={handleBackClick}>
                        <i className="fa-solid fa-chevron-left text-small me-2" style={{ color: "#484848" }} />
                    </button>
                    <span className="common-goal-offcanvas-title text-small">{renderTitle()}</span>
                </div>
            </div>

            <ConfirmLeaveModal
                open={showConfirm}
                onConfirm={handleConfirmLeave}
                onCancel={handleCancelLeave}
            />
        </>
    );
}

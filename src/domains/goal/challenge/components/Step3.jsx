import { useState } from "react";
import "../css/CreateChallenge.css";

export default function Step3({ data, setData }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    };

    // 체크박스 상태를 data에서 관리하도록 수정
    const checks = data.checks || {
        positive: false,
        responsible: false,
        fairReview: false,
    };

    const handleCheck = (checkName) => {
        setData(prev => ({
            ...prev,
            checks: {
                ...prev.checks,
                [checkName]: !prev.checks?.[checkName]
            }
        }));
    };

    return (
        <>
            <div className="container mt-4">
                <h5>
                    지금부터 당신은<br />
                     챌린지를 이끌어갈 <strong>flog 리더</strong>입니다. 
                </h5>
                <p className="text-muted mt-2">시작 전에 아래 3가지를 약속해 주세요!</p>

                <div className="form-check mt-4">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="positive"
                        checked={checks.positive}
                        onChange={() => handleCheck('positive')}
                    />
                    <label className="form-check-label" htmlFor="positive">
                        누구나 즐겁게 참여할 수 있는 챌린지가 되도록 힘써주실 거죠?
                    </label>
                </div>

                <div className="form-check mt-3">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="responsible"
                        checked={checks.responsible}
                        onChange={() => handleCheck('responsible')}
                    />
                    <label className="form-check-label" htmlFor="responsible">
                        참여자들의 기록과 예치 포인트가 모이는 챌린지예요. 신뢰를 지켜주실 수 있죠?
                    </label>
                </div>

                <div className="form-check mt-3" style={{ paddingBottom: "2rem" }}>
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="fairReview"
                        checked={checks.fairReview}
                        onChange={() => handleCheck('fairReview')}
                    />
                    <label className="form-check-label" htmlFor="fairReview">
                        <strong>공정한 인증 확인을 약속해 주세요!</strong>
                        <br />
                        <small className="text-muted">
                            flog에서 개설한 챌린지의 인증 기록은 리더가 직접 확인하고 관리해요.
                            참여자들이 믿고 기록할 수 있도록 공정하게 검토해 주세요.
                        </small>
                    </label>
                </div>
            </div>
        </>
    );
}

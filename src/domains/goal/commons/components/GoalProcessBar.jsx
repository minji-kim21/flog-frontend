
import "../css/GoalProcessBar.css";

export default function GoalProcessBar({ step, onNext, onPrev, isLastStep, isNextDisabled }) {
    return (
        <div className="row d-flex justify-content-between fixed-bottom border-top pb-2" style={{minWidth: "375px", maxWidth: "425px", margin: "0 auto", backgroundColor:"white"}}>
            <div className="col-auto">
                {step > 1 && (
                    <button className="c-before-button" onClick={onPrev}>이전</button>
                )}
            </div>
            <div className="col-auto">
                <button className="c-next-button" onClick={onNext} disabled={isNextDisabled}>
                    {isLastStep ? "챌린지 생성" : "다음"}
                </button>
            </div>
        </div>
    );
}

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../css/FloatingBtnMyChallenge.css';
import ConfirmModal from "./ConfirmCModal"; // 새로 만들 모달 컴포넌트

export default function FloatingBtnMyChallenge(){
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    const handleClick = () => setOpen(true); // 버튼 누르면 모달 열림
    const handleConfirm = () => {
        setOpen(false);
        navigate("/goal/leader/createtemplate/step1");
    };
    const handleClose = () => setOpen(false);

    return (
      <>
        <button className="c-floating-btn rounded-pill" onClick={handleClick}>
          <i className="bi bi-plus" style={{ color: "#484848", fontSize: "1.8rem" }} />
        </button>

        {/* 모달 */}
        <ConfirmModal open={open} onClose={handleClose} onConfirm={handleConfirm} />
      </>
    );
}
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import '../css/FloatingBtnMyChallenge.css'; // 스타일 파일 경로를 맞춰주세요

// export default function FloatingBtnMyChallenge(){

//     const navigate = useNavigate();

//     const handleClick = () => {
//         // navigate("/goal/myPage");
//         navigate("/goal/leader/createtemplate/step1");
//     };

//     return (
//             <button className="c-floating-btn rounded-pill" onClick={handleClick}>
//                  <i className="bi bi-plus " style={{ color: "#484848", marginBottom: "0.296rem", fontSize: "1.8rem" }}></i>
//                 {/* <span className="text-dark" style={{ marginTop: "0.1rem" }}>+</span> */}
//             </button>
//     );
// }

// 킵
{/* <i className="bi bi-camera text-dark" style={{ marginTop: "0.1rem" }}></i> */}
import { useRef, useState, useEffect } from "react";
import "../css/ExampleImages.css"; // CSS 분리

export default function ExampleImages({ onImageSelect, initialSuccessImg, initialFailImg }) {
    const [successImg, setSuccessImg] = useState(null);
    const [failImg, setFailImg] = useState(null);
    const [successFile, setSuccessFile] = useState(null);
    const [failFile, setFailFile] = useState(null);
    
    // 컴포넌트 마운트 시 기존 데이터 복원
    useEffect(() => {
        if (initialSuccessImg) {
            const url = URL.createObjectURL(initialSuccessImg);
            setSuccessImg(url);
            setSuccessFile(initialSuccessImg);
        }
        if (initialFailImg) {
            const url = URL.createObjectURL(initialFailImg);
            setFailImg(url);
            setFailFile(initialFailImg);
        }
    }, [initialSuccessImg, initialFailImg]);
    
    const handleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (!file) return;
        
        const url = URL.createObjectURL(file);
        
        if (type === "success") {
            setSuccessImg(url);
            setSuccessFile(file);
        } else {
            setFailImg(url);
            setFailFile(file);
        }

        // 상위 컴포넌트로 파일들 전달
        if (onImageSelect) {
            const newSuccessFile = type === "success" ? file : successFile;
            const newFailFile = type === "fail" ? file : failFile;
            onImageSelect(newSuccessFile, newFailFile);
        }
    };

    const handleDelete = (type) => {
        if (type === "success") {
            setSuccessImg(null);
            setSuccessFile(null);
        } else {
            setFailImg(null);
            setFailFile(null);
        }

        // 상위 컴포넌트로 파일들 전달
        if (onImageSelect) {
            const newSuccessFile = type === "success" ? null : successFile;
            const newFailFile = type === "fail" ? null : failFile;
            onImageSelect(newSuccessFile, newFailFile);
        }
    };

    const renderBox = (type, image, label) => (
        <div className="upload-box">        
            <div className="image-preview-wrapper">
                {image ? (
                    <>
                        <img src={image} alt="preview" className="preview-img" />
                        <i
                            className="bi bi-x-lg delete-icon"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(type);
                            }}
                        ></i>
                    </>
                ) : (
                    <label className="placeholder-content">
                        <input
                            type="file"
                            accept="image/*"
                            style={{ display: "none" }}
                            onChange={(e) => handleFileChange(e, type)}
                        />
                        <i className="bi bi-camera" style={{ fontSize: "2rem", color: "#aaa" }}></i>
                        <p style={{ fontSize: "0.66rem"}}>{label}</p>
                    </label>
                )}

                <div className={`bottom-bar ${type}`}>
                    <div className="bottom-button">
                        {type === "success" ? (
                            <i className="bi bi-check-lg" ></i>
                        ) : (
                            <i className="bi bi-x-lg" style={{ fontSize: "0.86rem" }}></i>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div>
            <div className="upload-wrapper">
                {renderBox("success", successImg, "인증 성공 예시를 추가해주세요.")}
                {renderBox("fail", failImg, "인증 실패 예시를 추가해주세요.")}
            </div>
        </div>
    );
}

// import { useRef, useState } from "react";
// import "../css/ExampleImages.css"; // CSS 분리

// export default function ExampleImages() {
//     const [successImg, setSuccessImg] = useState(null);
//     const [failImg, setFailImg] = useState(null);

//     const handleFileChange = (e, type) => {
//         const file = e.target.files[0];
//         if (!file) return;
//         const url = URL.createObjectURL(file);
//         if (type === "success") setSuccessImg(url);
//         else setFailImg(url);
//     };

//     const handleDelete = (type) => {
//         if (type === "success") setSuccessImg(null);
//         else setFailImg(null);
//     };

//     const renderBox = (type, image, label) => (
//         <div className="upload-box">        
//             <div className="image-preview-wrapper">
//                 {image ? (
//                     <>
//                         <img src={image} alt="preview" className="preview-img" />
//                         <i
//                             className="bi bi-x-lg delete-icon"
//                             onClick={(e) => {
//                                 e.stopPropagation();
//                                 handleDelete(type);
//                             }}
//                         ></i>
//                     </>
//                 ) : (
//                     <label className="placeholder-content">
//                         <input
//                             type="file"
//                             accept="image/*"
//                             style={{ display: "none" }}
//                             onChange={(e) => handleFileChange(e, type)}
//                         />
//                         <i className="bi bi-camera" style={{ fontSize: "2rem", color: "#aaa" }}></i>
//                         <p style={{ fontSize: "0.66rem"}}>{label}</p>
//                     </label>
//                 )}

//                 <div className={`bottom-bar ${type}`}>
//                     <div className="bottom-button">
//                         {type === "success" ? (
//                             // <i className="bi bi-circle"></i>
//                             // <i className="bi bi-check-circle-fill"></i>
//                             <i className="bi bi-check-lg" ></i>
//                         ) : (
//                             // <i className="bi bi-x-lg"></i>
//                             // <i className="bi bi-x-circle"></i>
//                             <i className="bi bi-x-lg" style={{ fontSize: "0.86rem" }}></i>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );








//     return (
//         <div>
//             <div className="upload-wrapper">
//                 {renderBox("success", successImg, "인증 성공 예시를 추가해주세요.")}
//                 {renderBox("fail", failImg, "인증 실패 예시를 추가해주세요.")}
//             </div>
//         </div>
//     );
// }

// ...existing code...
// import { useRef, useState } from "react";
// import "../css/ExampleImages.css"; // CSS 분리

// export default function ExampleImages({ onImageSelect }) {
//     const [successImg, setSuccessImg] = useState(null);
//     const [failImg, setFailImg] = useState(null);
//     const [successFile, setSuccessFile] = useState(null);
//     const [failFile, setFailFile] = useState(null);
    
//     const handleFileChange = (e, type) => {
//         const file = e.target.files[0];
//         if (!file) return;
        
//         const url = URL.createObjectURL(file);
        
//         if (type === "success") {
//             setSuccessImg(url);
//             setSuccessFile(file);
//         } else {
//             setFailImg(url);
//             setFailFile(file);
//         }

//         // 상위 컴포넌트로 파일들 전달
//         if (onImageSelect) {
//             const newSuccessFile = type === "success" ? file : successFile;
//             const newFailFile = type === "fail" ? file : failFile;
//             onImageSelect(newSuccessFile, newFailFile);
//         }
//     };

//     const handleDelete = (type) => {
//         if (type === "success") {
//             setSuccessImg(null);
//             setSuccessFile(null);
//         } else {
//             setFailImg(null);
//             setFailFile(null);
//         }

//         // 상위 컴포넌트로 파일들 전달
//         if (onImageSelect) {
//             const newSuccessFile = type === "success" ? null : successFile;
//             const newFailFile = type === "fail" ? null : failFile;
//             onImageSelect(newSuccessFile, newFailFile);
//         }
//     };

//     const renderBox = (type, image, label) => (
//         <div className="upload-box">        
//             <div className="image-preview-wrapper">
//                 {image ? (
//                     <>
//                         <img src={image} alt="preview" className="preview-img" />
//                         <i
//                             className="bi bi-x-lg delete-icon"
//                             onClick={(e) => {
//                                 e.stopPropagation();
//                                 handleDelete(type);
//                             }}
//                         ></i>
//                     </>
//                 ) : (
//                     <label className="placeholder-content">
//                         <input
//                             type="file"
//                             accept="image/*"
//                             style={{ display: "none" }}
//                             onChange={(e) => handleFileChange(e, type)}
//                         />
//                         <i className="bi bi-camera" style={{ fontSize: "2rem", color: "#aaa" }}></i>
//                         <p style={{ fontSize: "0.66rem"}}>{label}</p>
//                     </label>
//                 )}

//                 <div className={`bottom-bar ${type}`}>
//                     <div className="bottom-button">
//                         {type === "success" ? (
//                             <i className="bi bi-check-lg" ></i>
//                         ) : (
//                             <i className="bi bi-x-lg" style={{ fontSize: "0.86rem" }}></i>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );

//     return (
//         <div>
//             <div className="upload-wrapper">
//                 {renderBox("success", successImg, "인증 성공 예시를 추가해주세요.")}
//                 {renderBox("fail", failImg, "인증 실패 예시를 추가해주세요.")}
//             </div>
//         </div>
//     );
// }
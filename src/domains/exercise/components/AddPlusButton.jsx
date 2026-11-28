import React, {forwardRef} from "react";
import "../css/AddPlusButton.css";
import SvgWrite from '../../../../src/assets/write.svg';

export default forwardRef(function AddPlusButton({ onClick }, ref) {
    return (
        <button className="add-plus-button rounded-pill" onClick={onClick} ref={ref}>
            <i className="fa-solid fa-plus" style={{ marginTop: "0.1rem" }}></i>
            {/*<i className="fa-solid fa-pencil fs-6 text-dark" style={{marginTop: "0.1rem"}}></i>*/}
            {/* <img src={SvgWrite} alt="쓰기 아이콘" style={{ width: "1em", height: "1em" }} /> */}
            {/* <i className="fa-regular fa-pencil"></i> */}
        </button>
    );
});
import {useEffect, useRef, useState} from "react";
import {useSelector} from "react-redux";
import useInfoService from "../../service/infoService.js";
import BodyInfoModal from "./BodyInfoModal.jsx";
import AddPlusButton from "../AddPlusButton.jsx";
import '../../css/body/MyBodyInfo.css'

export default function MyBodyInfo ({ onDataUpdate }){

    const userId = useSelector((state) => state.auth.id);
    const modalRef = useRef(null);
    const [showModal, setShowModal] = useState(false);
    const [bodyInfo, setBodyInfo] = useState({});
    const addInfoButtonRef = useRef(null);
    const infoService = useInfoService();



    useEffect(() => {
        const fetchBodyInfo = async () => {
            // userId가 유효할 때만 API 호출을 시도
            if (userId) {
                try {
                    const bodyRes = await infoService.getBodyInfo(userId);
                    if(bodyRes.result === "success"){
                        setBodyInfo(bodyRes.bodyInfo);
                    } else {
                        setBodyInfo(null);
                    }
                } catch (error) {
                    console.error("신체 정보 조회 실패:", error);
                    // 오류 발생 시 상태를 초기화
                    setBodyInfo(null);
                }
            }
        };

        fetchBodyInfo();
    }, [userId]);

    const handleAddButtonClick = () => {
        setShowModal(true);
    };

    return(
        <>
            <div className="body-info-all-box">
                <div className="body-info-row">
                    <div className="col body-info-card">
                        <div className="text-center">
                            <div className="body-value">
                        <span className={bodyInfo?.weight ? "" : "no-data"}>
                            {bodyInfo?.weight || "-"}
                        </span>
                                {bodyInfo?.weight && <span className="unit">kg</span>}
                            </div>
                            <div className="body-label">몸무게</div>
                        </div>
                    </div>

                    <div className="col body-info-card">
                        <div className="text-center">
                            <div className="body-value">
                        <span className={bodyInfo?.fat ? "" : "no-data"}>
                            {bodyInfo?.fat || "-"}
                        </span>
                                {bodyInfo?.fat && <span className="unit">%</span>}
                            </div>
                            <div className="body-label">체지방</div>
                        </div>
                    </div>

                    <div className="col body-info-card">
                        <div className="text-center">
                            <div className="body-value">
                        <span className={bodyInfo?.muscle ? "" : "no-data"}>
                            {bodyInfo?.muscle || "-"}
                        </span>
                                {bodyInfo?.muscle && <span className="unit">kg</span>}
                            </div>
                            <div className="body-label">골격근량</div>
                        </div>
                    </div>
                </div>
            </div>


            {/*모달*/}
            <BodyInfoModal
                userId={userId}
                setBodyInfo={setBodyInfo}
                modalRef={modalRef}
                show={showModal}
                onHide={() => setShowModal(false)}
                triggerRef={addInfoButtonRef}
                onDataUpdate={onDataUpdate}
            />

            <AddPlusButton onClick={handleAddButtonClick}
                           ref={addInfoButtonRef}/>
        </>
    )
}
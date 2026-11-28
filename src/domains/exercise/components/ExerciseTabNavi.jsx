import { useLocation, useNavigate } from "react-router-dom"
import "../css/exerciseCommons/ExerciseTabNavi.css"
import "../css/ExerciseTabNavi.css"

export default function ExerciseTabNavi(){

    const navigate = useNavigate();
    const location = useLocation();

    const tabs = [
        { label: "기록", path: "/exercise" },
        { label: "사진", path: "/exercise/ex-photo" },
        { label: "신체", path: "/exercise/ex-body" }
    ];

    return(
        <>
            <div className="row">
                <div className="col text-center">
                    <div className="row">
                        {tabs.map((tab) => (
                            <div className="col" key={tab.path}>
                                <span onClick={() => navigate(tab.path)} className={`menu-tab ${location.pathname === tab.path ? "active" : ""}`} id="ex-tab-title-size">
                                    {tab.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}
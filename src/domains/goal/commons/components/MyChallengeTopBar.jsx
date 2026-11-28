import { useNavigate } from "react-router-dom";
import SvgBack from "../../../../commons/icons/back";


export default function MyChallengeTopBar({ title }) {
    const navigate = useNavigate();

    const goToBack = () => {
         navigate("/goal");
    };


    return (
        <div className="row py-2" style={{ marginBottom: '0.5rem', borderBottom: '0.063rem solid #ccc' }}>
            <div className="col-4" onClick={goToBack}>
                <div>
                    <SvgBack width="1em" height="1.04em" color="rgb(105, 105, 105)" />
                </div>
            </div>
            <div className="col-4  ps-4" style={{ position: 'relative', top: '2px' }}>
                {title}
            </div>
        </div>
    );
}
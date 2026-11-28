import { useNavigate } from "react-router-dom";
import SvgBack from "../../../../commons/icons/back";
import usePageService from "../../../../commons/service/pageService";

export default function GoalTopBar({ title }) {

    const { goToBack } = usePageService();
    const navigate = useNavigate();

    const handleGoToTemplateList = () => {
        navigate("/goal");
    }

    return (
        <>
            <div className="row d-flex justify-content-between align-items-center border-bottom" style={{ height: '2.75rem', borderBottom: '0.063rem solid #ccc' }}>
                <div className="col-1" onClick={goToBack}>
                    <div >
                        <SvgBack width="1em" height="1.04em" color="rgb(105, 105, 105)" />
                    </div>
                </div>
                <div className="col-9 d-flex justify-content-center ps-4" style={{ position: 'relative', top: '2px' }}>
                    {title}
                </div>
                <div className="col-2 d-flex  justify-content-center ps-3" onClick={handleGoToTemplateList}>
                    <i className="bi bi-x-lg" style={{ fontSize: '1.204em', color: 'rgb(105, 105, 105)', position: 'relative', top: '1px' }}></i>
                </div>
            </div>

        </>

    );

}
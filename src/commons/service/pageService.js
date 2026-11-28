import { useNavigate } from "react-router-dom"

export default function usePageService(){

    const navigate = useNavigate();

    const goToBack = () => {
        navigate(-1);
    }

    const goToHome = () => {
        navigate("/");
    }

    const goToEditInfo = () => {
        navigate("/editInfo")
    }

    return {goToBack, goToHome, goToEditInfo};

}
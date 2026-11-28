import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function useAuthRedirect(){
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('로그인이 필요합니다.');
            navigate('/', { replace: true });
        }
    }, [navigate]);

}
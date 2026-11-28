import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginAction } from "../../../redux/authSlice";
import useCalorieService from "../services/calorieService";

const useAuthCheck = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { verifyToken } = useCalorieService();

  useEffect(() => {
    const checkToken = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/");
        return;
      }

      try {
        const json = await verifyToken(token);
        const { id, nickname, img } = json.data;
        dispatch(loginAction({ id, nickname, img }));
      } catch (error) {
        console.error("토큰 검증 실패:", error);
        localStorage.removeItem("token");
        navigate("/");
      }
    };

    checkToken();
  }, [dispatch, navigate]);
};

export default useAuthCheck;
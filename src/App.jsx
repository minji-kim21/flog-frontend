import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './commons/pages/Login.jsx' 
import ExerciseRoutes from './routes/ExerciseRoutes.jsx'
import AccountBookRoutes from './routes/AccountBookRoutes.jsx'
import CommonsRoutes from './routes/CommonsRoutes.jsx'
import ScheduleRoutes from './routes/ScheduleRoutes.jsx'
import GoalRoutes from './routes/GoalRoutes.jsx'
import MealRoutes from './routes/MealRoutes.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { loginAction } from './redux/authSlice.js'
import useUserService from './commons/service/userService.js'
import MyPageRoutes from './routes/MyPageRoutes.jsx'
import Layout from './commons/components/Layout.jsx'
import AutoJoinRoom from './domains/meal/pages/AutoJoinRoom.jsx'


function App() {
   const authInfo = useSelector((state) => state.auth);
  // App 최초 마운트시에 로그인 여부 확인 - 추가한것
  const dispatch = useDispatch();
  const { verifyToken } = useUserService();

  useEffect(() => {

    const checkToken = async () => {

      const token = localStorage.getItem("token");
      if (token) {
        try {
          const json = await verifyToken(token);
          const { id, nickname, img } = json.data;
          dispatch(loginAction({ id, nickname, img }));

        } catch (error) {
          console.error(error);
          localStorage.removeItem("token");
        }

      }

    }

    checkToken();

  }, [dispatch]);


  return (
    <>
      <BrowserRouter>
        <Routes>
   
          <Route element={<Layout/>}>
            <Route path="/exercise/*" element={<ExerciseRoutes />} />
            <Route path="/accountbook/*" element={<AccountBookRoutes />} />
            <Route path="/meal/*" element={<MealRoutes />} />
            <Route path="/schedule/*" element={<ScheduleRoutes />} />
            <Route path="/goal/*" element={<GoalRoutes />} />
            <Route path="/mypage/*" element={<MyPageRoutes />} />
            <Route path="/test" element={<AutoJoinRoom />} />
          </Route>

          {/* 로그인 외 공통 페이지(메인, 회원가입 등) 및 404 처리를 담당합니다. */}
          <Route path="/*" element={<CommonsRoutes />} />
          
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

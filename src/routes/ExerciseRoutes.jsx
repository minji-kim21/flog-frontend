import { Route, Routes, useNavigate } from "react-router-dom";
import ExerciseRecord from "../domains/exercise/pages/ExerciseRecord.jsx";
import ExercisePhoto from "../domains/exercise/pages/ExercisePhoto.jsx";
import BodyInfo from "../domains/exercise/pages/BodyInfo.jsx";
import RoutinePage from "../domains/exercise/pages/record/RoutinePage.jsx";
import AddExRoutine from "../domains/exercise/pages/record/AddExRoutine.jsx";
import AddExercise from "../domains/exercise/pages/record/AddExercise.jsx";
import RoutineForExInput from "../domains/exercise/pages/record/RoutineForExInput.jsx";
import AddPhoto from "../domains/exercise/pages/photo/AddPhoto.jsx";
import DetailPhoto from "../domains/exercise/pages/photo/DetailPhoto.jsx";
import EditPhoto from "../domains/exercise/pages/photo/EditPhoto.jsx";
import FollowerList from "../domains/exercise/pages/follow/FollowerList.jsx";
import EditExercise from "../domains/exercise/pages/record/EditExercise.jsx";
import EditExRoutine from "../domains/exercise/pages/record/EditExRoutine.jsx";
import ExHome from "../domains/exercise/pages/home/ExHome.jsx";

export default function ExerciseRoutes(){

    return (
        <Routes>
            <Route path="" element={<ExerciseRecord/>}/>
            <Route path="/ex-photo" element={<ExercisePhoto/>} />
            <Route path="/ex-body" element={<BodyInfo/>}/>

            <Route path="/routine" element={<RoutinePage/>} />
            <Route path="/add-routine" element={<AddExRoutine/>}/>
            <Route path="/add-ex" element={<AddExercise/>} />
            <Route path="/edit-ex/:id" element={<EditExercise/>} />
            <Route path="/edit-routine/:id" element={<EditExRoutine/>} />
            {/* 운동에서 루틴불러오기 페이지 */}
            <Route path="/routine-for-ex-input" element={<RoutineForExInput/>} />
            {/* 사진 자세히 보기 */}
            <Route path="/ex-detail-photo/:id" element={<DetailPhoto/>} />

            <Route path="/add-photo" element={<AddPhoto/>} />
            <Route path="/edit-photo/:id" element={<EditPhoto/>} />

            <Route path="/follower-list" element={<FollowerList/>} />

            <Route path="/ex-home" element={<ExHome/>} />
        </Routes>
    )
}
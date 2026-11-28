import { Route, Routes } from "react-router-dom";
import SchSchedulerHome from "../domains/schedule/pages/SchSchedulerHome";
import SchScheduleCreatePage from "../domains/schedule/pages/SchScheduleCreatePage";
import SchCategoryPage from "../domains/schedule/pages/SchCategoryPage";
import SchDiaryCreatePage from "../domains/schedule/pages/SchDiaryCreatePage";
import SchDiaryListPage from "../domains/schedule/pages/SchDiaryListPage";
import SchTodoCreatePage from "../domains/schedule/pages/SchTodoCreatePage";
import SchTodoListPage from "../domains/schedule/pages/SchTodoListPage";
import SchViewSchedulePage from "../domains/schedule/pages/SchViewSchedulePage";
import SchViewDiaryPage from "../domains/schedule/pages/SchViewDiaryPage";
import SchViewTodoPage from "../domains/schedule/pages/SchViewTodoPage";


export default function ScheduleRoutes(){
    return(
        <Routes>
            <Route path="" element={<SchSchedulerHome />} />
            <Route path="create" element={<SchScheduleCreatePage />} />
            <Route path="category" element={<SchCategoryPage />} />
            <Route path="diary/create" element={<SchDiaryCreatePage />} />
            <Route path="diary/edit/:id" element={<SchDiaryCreatePage />} />
            <Route path="diaries" element={<SchDiaryListPage />} />
            <Route path="todo/create" element={<SchTodoCreatePage />} />
            <Route path="todo/edit/:id" element={<SchTodoCreatePage />} />
            <Route path="todos" element={<SchTodoListPage />} />
            <Route path="view-schedules" element={<SchViewSchedulePage />} />
            <Route path="view-diary" element={<SchViewDiaryPage />} />
            <Route path="view-todo" element={<SchViewTodoPage />} />
        </Routes>
    )
}
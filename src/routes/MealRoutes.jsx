import { Route, Routes } from "react-router-dom";
import MainPage from "../domains/meal/pages/MainPage";
import MealCalendar from "../domains/meal/pages/MealCalendar";
import RestaurantMap from "../domains/meal/pages/RestaurantMap";
import RestaurantReviewPage from "../domains/meal/pages/RestaurantReviewPage";
import GroupPage from "../domains/meal/pages/GroupPage";
import GroupDetailPage from "../domains/meal/pages/GroupDetailPage";
// import MeetingChat from "../domains/meal/pages/MeetingChat";

export default function MealRoutes(){
    return (
        <Routes>
            <Route path="" element={<MainPage/>}/>
            <Route path="calendar" element={<MealCalendar/>}/>
            <Route path="map" element={<RestaurantMap />}/>
            <Route path="review/:placeId" element={<RestaurantReviewPage />}/>
            <Route path="group" element={<GroupPage />}/>
            <Route path="group/:groupId" element={<GroupDetailPage />}/>
            {/* <Route path="chat/:meetingId" element={<MeetingChat />} /> */}
        </Routes>
    )
}
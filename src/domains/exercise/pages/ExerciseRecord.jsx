import TopNavigation from "../../../commons/components/TopNavigation.jsx";
import BottomNavigation from "../../../commons/components/BottomNavigation.jsx";
import 'react-calendar/dist/Calendar.css';

import {useEffect, useState} from "react";
import Calendar from "react-calendar";
import ExerciseTabNavi from "../components/ExerciseTabNavi.jsx";
import useExerciseService from "../service/exerciseService.js";
import useAuthGuard from "../service/authGuard.js";
import ExerciseLogList from "../components/ExerciseLogList.jsx";
import AddPlusButton from "../components/AddPlusButton.jsx";
import ExOffcanvas from "../components/ExOffcanvas.jsx";
import { v4 as uuidv4 } from 'uuid';

import 'react-datepicker/dist/react-datepicker.css';
import '../css/ExerciseRecord.css';
import { set } from "date-fns";
import ExCalendar from "../components/record/ExCalendar.jsx";
import RoutinePage from "../pages/record/RoutinePage.jsx";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../redux/authSlice.js";
import SessionTimeoutModal from "../components/commons/SessionTimeoutModal.jsx";
import usePageService from "../../../commons/service/pageService.js";


export default function ExerciseRecord() {

    const [activeTab, setActiveTab] = useState('record');
    
    // 이 state들을 ExCalendar로 전달해야 합니다.
    const [date, setDate] = useState(new Date());
    const [exerciseLog, setExerciseLog] = useState([]);
    const [recordsByDate, setRecordsByDate] = useState({});
    const [isModalOpen, setIsModalOpen] = useState(false);
    const pageService = usePageService();
    const dispatch = useDispatch();

    const handleModalClose = () => {
        dispatch(logoutAction());
        pageService.goToHome();
    };

    const checkAuthToken = () => {
        const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
        if (!token) {
            setIsModalOpen(true);
            return false;
        }
        return true;
    };

    useEffect(() => {
        if (!checkAuthToken()) return;
    }, []);

    return(
        <>
            <div className="container">
                <TopNavigation/>

                {/* 상단 리모콘 */}
                <ExerciseTabNavi/>

                {/* <div className="row">
                    <div className="col my-3 text-center ex-exercise-record-add-routine" onClick={goRoutinePage}>
                        <span>나의 루틴 관리 <i className="fa-solid fa-forward"></i></span>
                    </div>
                </div> */}

                <div className="row">
                    <div className="col ex-record-top-change-btn">
                        <button className={`${activeTab === 'record' ? 'ex-record-top-change-inner-btn-active' : 'ex-record-top-change-inner-btn'} me-1`}
                        onClick={() => setActiveTab('record')}>운동 기록</button>
                        <button className={`${activeTab === 'routine' ? 'ex-record-top-change-inner-btn-active' : 'ex-record-top-change-inner-btn'}`}
                        onClick={() => setActiveTab('routine')}>운동 루틴</button>
                    </div>
                </div>

                {/* 메인 내용 */}
                {activeTab === 'record' && <ExCalendar
                    date={date} 
                    setDate={setDate} 
                    exerciseLog={exerciseLog} 
                    setExerciseLog={setExerciseLog} 
                    recordsByDate={recordsByDate} 
                    setRecordsByDate={setRecordsByDate}/>}
                {activeTab === 'routine' && <RoutinePage/>}
                

                <BottomNavigation/>
            </div>
            <SessionTimeoutModal isOpen={isModalOpen} onClose={handleModalClose} />

        </>
    )
}
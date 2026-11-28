import Calendar from "react-calendar";
import ExerciseLogList from "../ExerciseLogList";
import AddPlusButton from "../AddPlusButton";
import { useEffect, useState, useCallback } from "react";
import useExerciseService from "../../service/exerciseService";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../../redux/authSlice";
import AlertModal from "../commons/AlertModal";
import '../../css/record/ExCalendar.css'
import usePageService from "../../../../commons/service/pageService";
import useExPageService from "../../service/exPageService";

export default function ExCalendar ({ date, setDate, exerciseLog, setExerciseLog, recordsByDate, setRecordsByDate }){

    const exerciseService = useExerciseService();
    const pageService = usePageService();
    const exPageService = useExPageService();
    const dispatch = useDispatch();

    const [modal, setModal] = useState({ isOpen: false, title: '', message: '' });

    const formatDate = (dateObj) => {
        if (!dateObj) return '';
        return dateObj.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).replace(/\. /g, '-').replace(/\.$/, '');
    };

    const fetchExerciseLog = useCallback(async () => {
        try {
            const logDate = formatDate(date);
            const res = await exerciseService.getExerciseLog(logDate);
            if (res && res.length > 0) {
                setExerciseLog(res);
                console.log("운동 기록 조회 성공3:", res)
            } else {
                setExerciseLog([]);
                console.log("운동기록이 없거나 빈 배열")
            }
        } catch (err) {
            console.error("log 운동 기록 조회 실패:", err);
            if (err.response?.status === 401 || err.message === "로그인이 필요합니다.") {
                setModal({
                    isOpen: true,
                    title: "인증 실패",
                    message: "세션이 만료되었거나 로그인이 필요합니다. 로그인 페이지로 이동합니다."
                    // message: 
                    //     <>
                    //         <div>세션이 만료되었거나 로그인이 필요합니다.</div>
                    //         <div>로그인 페이지로 이동합니다.</div>
                    //     </>
                });
            }
        }
    }, [date]);

    const getAllRecordedDates = useCallback(async() => {
        try {
            const response = await exerciseService.getAllRecordedDates();
            const recordMap = {};
            response.forEach(dateStr => {
                recordMap[dateStr] = true;
            });
            setRecordsByDate(recordMap);
        } catch(error){
            console.error("date운동 기록 조회 실패:", error);
            if (error.response?.status === 401 || error.message === "로그인이 필요합니다.") {
                setModal({
                    isOpen: true,
                    title: "인증 실패",
                    message: "세션이 만료되었거나 로그인이 필요합니다. 로그인 페이지로 이동합니다."
                    // message:
                    //     <>
                    //         <div>세션이 만료되었거나 로그인이 필요합니다.</div>
                    //         <div>로그인 페이지로 이동합니다.</div>
                    //     </>
                });
            }
        }
    }, []);

    const handleDeleteSuccess = useCallback(() => {
        fetchExerciseLog();
        getAllRecordedDates();
    }, [fetchExerciseLog, getAllRecordedDates]);

    useEffect(() => {
        fetchExerciseLog();
    }, [date, fetchExerciseLog]);

    useEffect(() => {
        getAllRecordedDates();
    }, [getAllRecordedDates]);

    // AddExercise.jsx로 이동
    const handleAddButtonClick = () => {
        exPageService.goToAddExercise({selectedDate: date});
    };

    const handleCloseModal = () => {
        setModal({ isOpen: false, title: '', message: '' });
        dispatch(logoutAction());
        pageService.goToHome();
    }

    return(
        <>
            <AlertModal 
                isOpen={modal.isOpen}
                onClose={handleCloseModal}
                title={modal.title}
                message={modal.message}
            />

            <div className="row">
                <div className="col">
                    <Calendar onChange={setDate} value={date} locale="ko-KR" className="custom-calendar"
                    calendarType="gregory" prev2Label={null} next2Label={null}
                    tileContent={({date: d, view}) => {
                        const dateStr = formatDate(d);
                        const isRecord = recordsByDate[dateStr];
                        if(view === 'month'){
                            return (<div className="tile-wrapper">
                                <span className="tile-day">{d.getDate()}</span>
                                <span className="tile-dot">{isRecord ? '●' : ''}</span>
                            </div>);
                        }
                        return  null;
                    }}
                    formatDay={() => ""}
                    />
                    {/* <div className="d-flex justify-content-end mb-2">
                        <button className="btn-today" onClick={() => setDate(new Date())}>오늘</button>
                    </div> */}
                </div>
            </div>

            <div className="row">
                <div className="col mt-4 p-0">
                    {/* <p>{formatDate(date)}</p> */}
                    <ExerciseLogList exerciseLog={exerciseLog} onDeleteSuccess={handleDeleteSuccess} />
                </div>
            </div>

            {/* 추가 버튼 */}
            <AddPlusButton onClick={handleAddButtonClick} />

        </>
    )
}
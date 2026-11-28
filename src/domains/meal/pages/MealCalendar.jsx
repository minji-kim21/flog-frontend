import BottomNavigation from "../../../commons/components/BottomNavigation";
import TopNavigation from "../../../commons/components/TopNavigation";
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useEffect, useState } from "react";
import '../css/MealCalendar.css';
import useCalorieService from "../services/calorieService";
import DayCalorie from "../components/DayCalorie";
import BackButton from "../components/BackButton";

export default function MealCalendar() {

    const [date, setDate] = useState(new Date());
    const { findCalorie, insertDayCalorie } = useCalorieService();
    const [calorieData, setCalorieData] = useState([]);
    const [error, setError] = useState(null);

    const formatDate = (date) => {
        return date.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).replace(/\. /g, '-').replace(/\.$/, '');
    };

    useEffect(() => {
        async function fetchCalorie() {
            try {
                const data = await findCalorie();
                setCalorieData(data);
            } catch (err) {
                console.error("칼로리 조회 실패:", err);
                setError(err);
            }
        }
        fetchCalorie();
    }, []);

    // 날짜 선택 핸들러
    const handleDateChange = async (newDate) => {
        const today = new Date();
        // 오늘 이전 날짜라면 insertDayCalorie 실행
        if (newDate < new Date(today.getFullYear(), today.getMonth(), today.getDate())) {
            try {
                const formatted = formatDate(newDate);
                await insertDayCalorie(formatted);
                // 다시 데이터 갱신
                const data = await findCalorie();
                setCalorieData(data);
            } catch (err) {
                console.error("insertDayCalorie 실패:", err);
                setError(err);
            }
        }
        setDate(newDate);
    };

    if (error) return <div>오류 발생: {error.message}</div>;
    if (!calorieData) return <div>로딩 중...</div>;

    return (
        <>
            <div className="container">

                <TopNavigation />

                <div className="position-relative mt-4 mb-2">
                    <BackButton />
                    <h5 className="mt-3" style={{ textAlign: "center" }}>나의 식사 기록</h5>
                </div>

                {/* 달력 */}
                <div className="row mt-3 px-1">
                    <div className="col d-flex justify-content-center px-1">
                        <Calendar
                            onChange={handleDateChange}
                            value={date}
                            locale="ko-KR"
                            className="m-calendar"
                            calendarType="gregory"
                            prev2Label={null}
                            next2Label={null}
                            formatDay={(locale, date) => date.getDate()}
                            tileClassName={({ date: d, view }) => {
                                if (view === 'month') {
                                    const today = new Date();
                                    if (
                                        d.getFullYear() === today.getFullYear() &&
                                        d.getMonth() === today.getMonth() &&
                                        d.getDate() === today.getDate()
                                    ) {
                                        return 'today';
                                    }
                                }
                                return null;
                            }}
                            tileContent={({ date: d, view }) => {
                                if (view !== "month") return null;

                                const key = formatDate(d);
                                const selected = calorieData.find((item) => item.date === key);
                                return selected ? (
                                    <div className="calendar-calorie-text">{selected.calorie} kcal</div>
                                ) : null;
                            }}
                        />
                    </div>           
                </div>

                <div className="row mt-0">
                    <div className="col">
                        <DayCalorie selectedDate={formatDate(date)}/>
                    </div>
                </div>

                <BottomNavigation />
            </div>
        </>
    )
}

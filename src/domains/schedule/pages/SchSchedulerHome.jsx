import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TopNavigation from "../../../commons/components/TopNavigation";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import SchCalendarHeader from "../components/schScheduler/SchCalendarHeader.jsx";
import SchCalendarDayView from "../components/schScheduler/SchCalendarDayView.jsx";
import SchCalendarWeekView from "../components/schScheduler/SchCalendarWeekView.jsx";
import SchCalendarMonthView from "../components/schScheduler/SchCalendarMonthView.jsx";
import { schScheduleService } from "../services/schScheduleService";
import '../css/SchSchedulerHome.css';

export default function SchSchedulerHome() {
  const [view, setView] = useState("month");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const userId = 1;

  useEffect(() => {
    loadSchedules();
  }, [selectedDate, view]);

  const loadSchedules = async () => {
    try {
      setLoading(true);
      
      const { startDate, endDate } = getDateRange();
      
      const response = await schScheduleService.getSchedules(
        userId, 
        startDate, 
        endDate
      );
      
      if (response.result && Array.isArray(response.result)) {
        setSchedules(response.result);
      }
    } catch (error) {
      console.error('Error loading schedules:', error);
      setSchedules([]);
    } finally {
      setLoading(false);
    }
  };

  const getDateRange = () => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const date = selectedDate.getDate();

    switch (view) {
      case "day":
        const dayStart = new Date(year, month, date);
        const dayEnd = new Date(year, month, date);
        return {
          startDate: dayStart.toISOString().split('T')[0],
          endDate: dayEnd.toISOString().split('T')[0]
        };
      
      case "week":
        const weekStart = new Date(selectedDate);
        const dayOfWeek = weekStart.getDay();
        weekStart.setDate(weekStart.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 6);
        return {
          startDate: weekStart.toISOString().split('T')[0],
          endDate: weekEnd.toISOString().split('T')[0]
        };
      
      case "month":
      default:
        const monthStart = new Date(year, month, 1);
        const monthEnd = new Date(year, month + 1, 0);
        return {
          startDate: monthStart.toISOString().split('T')[0],
          endDate: monthEnd.toISOString().split('T')[0]
        };
    }
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
    const dateString = date.toISOString().split('T')[0];
    navigate(`/schedule/create?date=${dateString}`);
  };

  const handleTimeSlotClick = (date, hour) => {
    const timeString = `${hour.toString().padStart(2, '0')}:00`;
    const dateString = date.toISOString().split('T')[0];
    navigate(`/schedule/create?date=${dateString}&time=${timeString}`);
  };

  const handleDateChange = (newDate) => {
    setSelectedDate(newDate);
  };

  const renderView = () => {
    const commonProps = {
      events: schedules,
      loading: loading
    };

    switch (view) {
      case "day": 
        return (
          <SchCalendarDayView 
            date={selectedDate} 
            onTimeSlotClick={handleTimeSlotClick}
            {...commonProps}
          />
        );
      case "week": 
        return (
          <SchCalendarWeekView 
            date={selectedDate} 
            onTimeSlotClick={handleTimeSlotClick}
            {...commonProps}
          />
        );
      case "month": 
        return (
          <SchCalendarMonthView 
            currentDate={selectedDate} 
            onDayClick={handleDateClick}
            {...commonProps}
          />
        );
      default: 
        return null;
    }
  };

  return (
    <div className="container">
      <TopNavigation />
      <div className="sch-scheduler-home__content">
        <div className="sch-scheduler-home__calendar-container">
          <SchCalendarHeader
            selectedDate={selectedDate}
            onDateChange={handleDateChange}
            currentView={view}
            onViewChange={setView}
          />
          {renderView()}
        </div>
      </div>
      <BottomNavigation />
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { Card, ProgressBar } from 'react-bootstrap';
import apiClient from '../config/apiClient';
import '../css/TodayStatus.css';
import useCalorieService from '../../domains/meal/services/calorieService';
import useExerciseService from '../../domains/exercise/service/exerciseService'; // 운동 서비스 추가
import todayGym from '../../assets/todayGym.png';
import todayFood from '../../assets/todayFood.png';
import todayGoal from '../../assets/todayGoal.png';
import todayMoney from '../../assets/todayMoney.png';
import todayToday from '../../assets/todayToday.png';
import todayChart from '../../assets/todayChart.png';
import successImg from '../../assets/success.png';
import failImg from '../../assets/fail.png';

const TodayStatus = () => {
    const [todayIncome, setTodayIncome] = useState(0);
    const [todayExpense, setTodayExpense] = useState(0);
    const [loading, setLoading] = useState(true);
    const [exerciseCompleted, setExerciseCompleted] = useState(false);

    const { getCalories, getGoalCalorie } = useCalorieService();
    const exerciseService = useExerciseService(); // 운동 서비스 사용
    const [todayCalorie, setTodayCalorie] = useState(0);
    const [goalCalorie, setGoalCalorie] = useState(0);

    // 오늘 날짜를 포맷팅하는 함수 (첫 번째 코드와 동일한 형식)
    const formatDate = (dateObj) => {
        if (!dateObj) return '';
        return dateObj.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).replace(/\. /g, '-').replace(/\.$/, '');
    };

    // 임시 데이터 (나중에 실제 데이터로 교체)
    const todayData = {
        exercise: {
            completed: exerciseCompleted,
            label: '운동 기록'
        },
        goal: {
            completed: true,
            label: '목표 확인'
        },
        schedule: {
            completed: 3,
            total: 5,
            label: '일정 완료'
        }
    };

    const fetchCalories = async () => {
        try {
            const data = await getCalories();
            const total = data.reduce((acc, cur) => acc + cur.totalCalorie, 0);
            setTodayCalorie(total);
        } catch (error) {
            console.error("칼로리 데이터를 가져오는 중 오류 발생:", error);
        }
    };

    const fetchGoalCalorie = async () => {
        try {
            const result = await getGoalCalorie();
            if (typeof result === 'number') {
                setGoalCalorie(result);
            }
        } catch (error) {
            console.error("목표 칼로리 데이터를 가져오는 중 오류 발생:", error);
        }
    };

    const fetchExerciseLog = async () => {
        try {
            const today = new Date();
            const todayStr = formatDate(today); // 오늘 날짜를 첫 번째 코드와 같은 형식으로 포맷
            
            const res = await exerciseService.getExerciseLog(todayStr);
            if (res && res.length > 0) {
                setExerciseCompleted(true); // 운동 기록이 있으면 완료
                console.log("오늘 운동 기록 있음:", res);
            } else {
                setExerciseCompleted(false); // 운동 기록이 없으면 미완료
                console.log("오늘 운동 기록 없음");
            }
        } catch (error) {
            console.error("운동 기록 조회 실패:", error);
            setExerciseCompleted(false); // 에러 발생시 미완료로 설정
        }
    };

    useEffect(() => {
        const fetchTodayTransactions = async () => {
            try {
                const todayDate = new Date();
                const year = todayDate.getFullYear();
                const month = String(todayDate.getMonth() + 1).padStart(2, '0');
                const day = String(todayDate.getDate()).padStart(2, '0');
                const today = `${year}-${month}-${day}`;

                const transactions = await apiClient.get(`/accountbook/transactions?date=${today}`);

                let income = 0;
                let expense = 0;

                transactions.forEach(tx => {
                    if (tx.type?.toLowerCase() === 'income') {
                        income += Number(tx.amount) || 0;
                    } else if (tx.type?.toLowerCase() === 'expense') {
                        expense += Number(tx.amount) || 0;
                    }
                });

                setTodayIncome(income);
                setTodayExpense(expense);
            } catch (error) {
                console.error("오늘의 거래 내역을 불러오는 데 실패했습니다.", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTodayTransactions();
        fetchCalories();
        fetchGoalCalorie();
        fetchExerciseLog(); // 운동 기록 조회 추가
    }, []);

    const getStatusIcon = (completed) => {
        return (
            <img
                src={completed ? successImg : failImg}
                alt={completed ? '성공' : '실패'}
                style={{ width: 20, height: 20, verticalAlign: 'middle' }}
            />
        );
    };

    const getProgressPercentage = (completed, total) => {
        return Math.round((completed / total) * 100);
    };

    const getProgressVariant = (percentage) => {
        if (percentage >= 80) return 'success';
        if (percentage >= 50) return 'warning';
        return 'danger';
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('ko-KR').format(amount);
    };

    return (
        <div className="mt-4">
            <div className="d-flex align-items-center mb-3">
                <img src={todayChart} alt="오늘의 현황" className="today-status-img me-2" />
                <h6 className="today-status-title mb-0">오늘의 현황</h6>
                <div className="today-status-line ms-2"></div>
            </div>

            <Card className="today-status-card">
                <Card.Body className="p-3">
                    {/* 운동 기록 */}
                    <div className="today-status-item">
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                                <img src={todayGym} alt="운동 기록" className="today-status-img me-2" />
                                <span className="today-status-label">{todayData.exercise.label}</span>
                            </div>
                            <div className="d-flex align-items-center">
                                <span className="today-status-icon me-1">
                                    {getStatusIcon(todayData.exercise.completed)}
                                </span>
                                <span className="today-status-text">
                                    {todayData.exercise.completed ? '완료' : '미작성'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* 식단 기록 */}
                    <div className="today-status-item">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                            <div className="d-flex align-items-center">
                                <img src={todayFood
                                } alt="식단 기록" className="today-status-img me-2" />
                                <span className="today-status-label">식단 기록</span>
                            </div>
                            <span className="today-status-count">
                                {todayCalorie} / {goalCalorie} kcal
                            </span>
                        </div>
                        <div className="today-status-progress">
                            <ProgressBar
                                now={getProgressPercentage(todayCalorie, goalCalorie)}
                                variant={getProgressVariant(getProgressPercentage(todayCalorie, goalCalorie))}
                                style={{ height: '6px' }}
                            />
                        </div>
                    </div>

                    {/* 목표 확인 */}
                    <div className="today-status-item">
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                                <img src={todayGoal} alt="목표 확인" className="today-status-img me-2" />
                                <span className="today-status-label">{todayData.goal.label}</span>
                            </div>
                            <div className="d-flex align-items-center">
                                <span className="today-status-icon me-1">
                                    {getStatusIcon(todayData.goal.completed)}
                                </span>
                                <span className="today-status-text">
                                    {todayData.goal.completed ? '완료' : '미완료'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* 가계 현황 */}
                    <div className="today-status-item">
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                                <img src={todayMoney} alt="가계 현황" className="today-status-img me-2" />
                                <span className="today-status-label">가계 현황</span>
                            </div>
                            <span className="today-status-count">
                                {loading ? '로딩중...' : (() => {
                                    const netAmount = todayIncome - todayExpense;
                                    const formattedNetAmount = formatCurrency(netAmount);
                                    return netAmount > 0 ? `+${formattedNetAmount}원` : `${formattedNetAmount}원`;
                                })()}
                            </span>
                        </div>
                    </div>

                    {/* 일정 완료 */}
                    <div className="today-status-item">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                            <div className="d-flex align-items-center">
                                <img src={todayToday} alt="일정 완료" className="today-status-img me-2" />
                                <span className="today-status-label">{todayData.schedule.label}</span>
                            </div>
                            <span className="today-status-count">
                                {todayData.schedule.completed}/{todayData.schedule.total}
                            </span>
                        </div>
                        <div className="today-status-progress">
                            <ProgressBar
                                now={getProgressPercentage(todayData.schedule.completed, todayData.schedule.total)}
                                variant={getProgressVariant(getProgressPercentage(todayData.schedule.completed, todayData.schedule.total))}
                                style={{ height: '6px' }}
                            />
                        </div>
                    </div>
                </Card.Body>
            </Card>
        </div>
    );
};

export default TodayStatus;
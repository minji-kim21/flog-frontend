import React from 'react';
import todayGym from '../../assets/todayGym.png';
import todayFood from '../../assets/todayFood.png';
import todayGoal from '../../assets/todayGoal.png';
import todayMoney from '../../assets/todayMoney.png';
import todayToday from '../../assets/todayToday.png';
import todayVideo from '../../assets/todayVideo.jpg';
import { Card, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import CommonGoalHeader from '../../domains/goal/commons/components/CommonGoalHeader';
import BottomNavigation from './BottomNavigation';

const QuickActionCards = () => {
    const navigation = useNavigate();

    const quickActions = [
        {
            id: 1,
            title: '운동 기록',
            subtitle: '오늘의 운동을 기록해보세요',
            icon: todayGym,
            bgColor: 'rgba(95, 167, 85, 0.1)',
            borderColor: 'rgb(95, 167, 85)',
            link: '/exercise',
            alt: '운동 기록'
        },
        {
            id: 2,
            title: '식단 등록',
            subtitle: '건강한 식단을 관리하세요',
            icon: todayFood,
            bgColor: 'rgba(255, 159, 67, 0.1)',
            borderColor: 'rgb(255, 159, 67)',
            link: '/meal',
            alt: '식단 등록'
        },
        {
            id: 3,
            title: '목표 확인',
            subtitle: '이번 달 목표를 확인해보세요',
            icon: todayGoal,
            bgColor: 'rgba(74, 144, 226, 0.1)',
            borderColor: 'rgb(74, 144, 226)',
            link: '/goal',
            alt: '목표 확인'
        },
        {
            id: 4,
            title: '가계 현황',
            subtitle: '꾸준한 재정 관리를 시작하세요',
            icon: todayMoney,
            bgColor: 'rgba(156, 136, 255, 0.1)',
            borderColor: 'rgb(156, 136, 255)',
            link: '/accountbook',
            alt: '가계 현황'
        },
        {
            id: 5,
            title: '일정 관리',
            subtitle: '오늘의 일정을 확인하세요',
            icon: todayToday,
            bgColor: 'rgba(255, 107, 129, 0.1)',
            borderColor: 'rgb(255, 107, 129)',
            link: '/schedule',
            alt: '일정 관리'
        },
        {
            id: 6,
            title: '화상 채팅',
            subtitle: '실시간으로 소통하세요',
            icon: todayVideo, // 화상채팅용 아이콘(카메라/비디오 아이콘) import 필요
            bgColor: 'rgba(0, 200, 200, 0.1)',   // 청록 계열 밝은 배경
            borderColor: 'rgb(0, 200, 200)',     // 테두리 컬러
            link: '/test',
            alt: '화상 채팅'
        }
    ];

    const handleCardClick = (link) => {
        // 실제로는 React Router의 navigate 사용
        // console.log(`Navigate to: ${link}`);
        // window.location.href = link;
        navigation(link);
    };

    return (

        <>



            <div className="mt-4">
                <div className="d-flex align-items-center mb-3">
                    <h6 className="quick-action-title mb-0">빠른 실행</h6>
                    <div className="quick-action-line ms-2" style={{
                        flex: 1,
                        height: '1px',
                        background: 'linear-gradient(to right, #dee2e6, transparent)'
                    }}></div>
                </div>

                <Row className="g-2">
                    {quickActions.slice(0, 6).map((action) => (
                        <Col xs={6} key={action.id}>
                            <Card
                                className="quick-action-card h-100"
                                onClick={() => handleCardClick(action.link)}
                                style={{
                                    backgroundColor: action.bgColor,
                                    borderColor: action.borderColor,
                                    cursor: 'pointer'
                                }}
                            >
                                <Card.Body className="d-flex flex-column align-items-center text-center p-3">
                                    <div className="quick-action-icon mb-2">
                                        <img src={action.icon} alt={action.alt} className="today-status-img" style={{ width: 32, height: 32 }} />
                                    </div>
                                    <h6 className="quick-action-card-title mb-1">
                                        {action.title}
                                    </h6>
                                    <small className="quick-action-card-subtitle text-muted">
                                        {action.subtitle}
                                    </small>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}

                    {/* 5번째 카드는 전체 너비로 배치 */}
                    {/* <Col xs={12}>
                    <Card
                        className="quick-action-card"
                        onClick={() => handleCardClick(quickActions[4].link)}
                        style={{
                            backgroundColor: quickActions[4].bgColor,
                            borderColor: quickActions[4].borderColor,
                            cursor: 'pointer'
                        }}
                    >
                        <Card.Body className="d-flex align-items-center p-3">
                            <div className="quick-action-icon me-3">
                                <img src={quickActions[4].icon} alt={quickActions[4].alt} className="today-status-img" style={{ width: 32, height: 32 }} />
                            </div>
                            <div className="flex-grow-1">
                                <h6 className="quick-action-card-title mb-1">
                                    {quickActions[4].title}
                                </h6>
                                <small className="quick-action-card-subtitle text-muted">
                                    {quickActions[4].subtitle}
                                </small>
                            </div>
                        </Card.Body>
                    </Card>
                </Col> */}
                </Row>
            </div>
        </>
    );
};

export default QuickActionCards;
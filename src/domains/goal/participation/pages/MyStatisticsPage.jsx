import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, Trophy, Calendar, Target, Users, Coins, BarChart3, PieChart } from 'lucide-react';
import CommonGoalHeader from '../../commons/components/CommonGoalHeader';
import BottomNavigation from '../../../../commons/components/BottomNavigation';

const MyStatisticsPage = () => {
    const [selectedPeriod, setSelectedPeriod] = useState('전체');

    const periods = ['전체', '최근 1개월', '최근 3개월'];

    // 목업 통계 데이터
    const stats = {
        totalChallenges: 12,
        completedChallenges: 8,
        ongoingChallenges: 1,
        upcomingChallenges: 2,
        failedChallenges: 1,
        totalDays: 245,
        completedDays: 198,
        averageAchievement: 83,
        totalSpent: 180000,
        totalRefunded: 124800,
        currentStreak: 7,
        longestStreak: 23
    };

    const categoryStats = [
        { category: '운동', count: 5, achievement: 85, color: '#ff6b6b' },
        { category: '독서', count: 3, achievement: 90, color: '#4ecdc4' },
        { category: '식단', count: 2, achievement: 75, color: '#45b7d1' },
        { category: '학습', count: 2, achievement: 80, color: '#96ceb4' }
    ];

    const monthlyData = [
        { month: '4월', challenges: 2, achievement: 88 },
        { month: '5월', challenges: 3, achievement: 82 },
        { month: '6월', challenges: 2, achievement: 90 },
        { month: '7월', challenges: 3, achievement: 78 },
        { month: '8월', challenges: 2, achievement: 85 }
    ];

    const successRate = Math.round((stats.completedChallenges / stats.totalChallenges) * 100);
    const achievementRate = Math.round((stats.completedDays / stats.totalDays) * 100);

    return (
        <>
      <div className="container px-0">
        <CommonGoalHeader title="나의 챌린지 기록" />
      </div>
      <div className="container">        
        <BottomNavigation />
      </div>
            <div className="container px-0" style={{ backgroundColor: '#fff' }}>

                <div style={{ padding: '1rem', fontFamily: 'sans-serif' }}>
                    {/* 기간 선택 */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{
                            display: 'flex',
                            gap: '0.5rem',
                            flexWrap: 'wrap'
                        }}>
                            {periods.map(period => (
                                <button
                                    key={period}
                                    onClick={() => setSelectedPeriod(period)}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        border: selectedPeriod === period ? '2px solid #26bba5' : '1px solid #eee',
                                        borderRadius: '20px',
                                        backgroundColor: selectedPeriod === period ? '#f0fffe' : '#fff',
                                        color: selectedPeriod === period ? '#26bba5' : '#666',
                                        fontSize: '0.85rem',
                                        cursor: 'pointer',
                                        fontWeight: selectedPeriod === period ? 'bold' : 'normal'
                                    }}
                                >
                                    {period}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 주요 지표 카드들 */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gap: '1rem',
                        marginBottom: '1.5rem'
                    }}>
                        <div style={{
                            border: '1px solid #eee',
                            borderRadius: '12px',
                            padding: '1rem',
                            textAlign: 'center',
                            backgroundColor: '#f8f9fa'
                        }}>
                            <Trophy style={{ width: '24px', height: '24px', color: '#26bba5', margin: '0 auto 0.5rem' }} />
                            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#26bba5' }}>
                                {stats.completedChallenges}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: '#666' }}>완료한 챌린지</div>
                        </div>

                        <div style={{
                            border: '1px solid #eee',
                            borderRadius: '12px',
                            padding: '1rem',
                            textAlign: 'center',
                            backgroundColor: '#f8f9fa'
                        }}>
                            <Target style={{ width: '24px', height: '24px', color: '#ffc107', margin: '0 auto 0.5rem' }} />
                            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#ffc107' }}>
                                {stats.averageAchievement}%
                            </div>
                            <div style={{ fontSize: '0.8rem', color: '#666' }}>평균 달성률</div>
                        </div>

                        <div style={{
                            border: '1px solid #eee',
                            borderRadius: '12px',
                            padding: '1rem',
                            textAlign: 'center',
                            backgroundColor: '#f8f9fa'
                        }}>
                            <Calendar style={{ width: '24px', height: '24px', color: '#dc3545', margin: '0 auto 0.5rem' }} />
                            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#dc3545' }}>
                                {stats.currentStreak}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: '#666' }}>현재 연속 일수</div>
                        </div>

                        <div style={{
                            border: '1px solid #eee',
                            borderRadius: '12px',
                            padding: '1rem',
                            textAlign: 'center',
                            backgroundColor: '#f8f9fa'
                        }}>
                            <TrendingUp style={{ width: '24px', height: '24px', color: '#28a745', margin: '0 auto 0.5rem' }} />
                            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#28a745' }}>
                                {successRate}%
                            </div>
                            <div style={{ fontSize: '0.8rem', color: '#666' }}>성공률</div>
                        </div>
                    </div>

                    {/* 상세 통계 */}
                    <div style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '1.5rem',
                        marginBottom: '1.5rem'
                    }}>
                        <h3 style={{
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem',
                            margin: '0 0 1rem 0'
                        }}>
                            상세 통계
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>총 참여 챌린지</span>
                                <span style={{ fontWeight: '500' }}>{stats.totalChallenges}개</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>완료한 챌린지</span>
                                <span style={{ fontWeight: '500', color: '#26bba5' }}>{stats.completedChallenges}개</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>진행 중</span>
                                <span style={{ fontWeight: '500', color: '#007bff' }}>{stats.ongoingChallenges}개</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>총 챌린지 일수</span>
                                <span style={{ fontWeight: '500' }}>{stats.totalDays}일</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>인증 완료 일수</span>
                                <span style={{ fontWeight: '500', color: '#26bba5' }}>{stats.completedDays}일</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>최장 연속 기록</span>
                                <span style={{ fontWeight: '500', color: '#dc3545' }}>{stats.longestStreak}일</span>
                            </div>
                        </div>
                    </div>

                    {/* 카테고리별 통계 */}
                    <div style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '1.5rem',
                        marginBottom: '1.5rem'
                    }}>
                        <h3 style={{
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem',
                            margin: '0 0 1rem 0',
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            <PieChart style={{ width: '18px', height: '18px', marginRight: '8px' }} />
                            카테고리별 통계
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {categoryStats.map(item => (
                                <div key={item.category} style={{ display: 'flex', alignItems: 'center' }}>
                                    <div style={{
                                        width: '12px',
                                        height: '12px',
                                        borderRadius: '50%',
                                        backgroundColor: item.color,
                                        marginRight: '12px'
                                    }}></div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            marginBottom: '4px'
                                        }}>
                                            <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{item.category}</span>
                                            <span style={{ fontSize: '0.8rem', color: '#666' }}>{item.count}개</span>
                                        </div>
                                        <div style={{
                                            width: '100%',
                                            height: '6px',
                                            backgroundColor: '#f0f0f0',
                                            borderRadius: '3px',
                                            overflow: 'hidden'
                                        }}>
                                            <div style={{
                                                width: `${item.achievement}%`,
                                                height: '100%',
                                                backgroundColor: item.color,
                                                borderRadius: '3px'
                                            }}></div>
                                        </div>
                                        <div style={{
                                            fontSize: '0.75rem',
                                            color: '#666',
                                            textAlign: 'right',
                                            marginTop: '2px'
                                        }}>
                                            평균 {item.achievement}%
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 월별 트렌드 */}
                    <div style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '1.5rem',
                        marginBottom: '1.5rem'
                    }}>
                        <h3 style={{
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem',
                            margin: '0 0 1rem 0',
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            <BarChart3 style={{ width: '18px', height: '18px', marginRight: '8px' }} />
                            월별 트렌드
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {monthlyData.map(item => (
                                <div key={item.month} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>{item.month}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <span style={{ fontSize: '0.8rem', color: '#666' }}>
                                            {item.challenges}개 참여
                                        </span>
                                        <span style={{
                                            fontSize: '0.8rem',
                                            fontWeight: 'bold',
                                            color: item.achievement >= 85 ? '#26bba5' : item.achievement >= 75 ? '#ffc107' : '#dc3545'
                                        }}>
                                            {item.achievement}%
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 포인트 통계 */}
                    <div style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '1.5rem',
                        marginBottom: '2rem'
                    }}>
                        <h3 style={{
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            marginBottom: '1rem',
                            margin: '0 0 1rem 0',
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            <Coins style={{ width: '18px', height: '18px', marginRight: '8px' }} />
                            포인트 통계
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>총 사용한 포인트</span>
                                <span style={{ fontWeight: '500', color: '#dc3545' }}>
                                    -{stats.totalSpent.toLocaleString()}P
                                </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#666', fontSize: '0.9rem' }}>총 환급받은 포인트</span>
                                <span style={{ fontWeight: '500', color: '#26bba5' }}>
                                    +{stats.totalRefunded.toLocaleString()}P
                                </span>
                            </div>
                            <div style={{
                                borderTop: '1px solid #eee',
                                paddingTop: '0.75rem',
                                marginTop: '0.5rem'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>실제 지출</span>
                                    <span style={{
                                        fontWeight: 'bold',
                                        fontSize: '1.1rem',
                                        color: '#333'
                                    }}>
                                        {(stats.totalSpent - stats.totalRefunded).toLocaleString()}P
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default MyStatisticsPage;
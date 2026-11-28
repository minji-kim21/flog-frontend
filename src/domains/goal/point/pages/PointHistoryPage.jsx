import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Minus, Calendar, Filter, X, Target, RotateCcw } from 'lucide-react';
import CommonGoalHeader from '../../commons/components/CommonGoalHeader';
import BottomNavigation from '../../../../commons/components/BottomNavigation';
import usePointHistory from '../hooks/usePointHistory';

const PointHistoryPage = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [historyData, setHistoryData] = useState([]);
  const [currentBalance, setCurrentBalance] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const { getPointHistory, getCurrentBalance } = usePointHistory();

  // 데이터 로드
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const [historyResult, balanceResult] = await Promise.all([
          getPointHistory(),
          getCurrentBalance()
        ]);
        
        setHistoryData(historyResult || []);
        setCurrentBalance(balanceResult?.balance || 0);
      } catch (err) {
        console.error('데이터 로드 실패:', err);
        setError(err.message || '데이터를 불러오는데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const periods = [
    { value: 'all', label: '전체' },
    { value: '1week', label: '1주일' },
    { value: '1month', label: '1개월' },
    { value: '3months', label: '3개월' }
  ];

  const types = [
    { value: 'all', label: '전체' },
    { value: 'charge', label: '충전' },
    { value: 'use', label: '참여' },
    { value: 'cancel', label: '취소' },
    { value: 'refund', label: '환급' }
  ];

  const getTypeInfo = (type) => {
    switch (type) {
      case 'charge':
        return { icon: Plus, color: '#26bba5', bgColor: '#f0fffe' };
      case 'use':
        return { icon: Target, color: '#dc3545', bgColor: '#fff5f5' };
      case 'cancel':
        return { icon: X, color: '#ff6b6b', bgColor: '#fff0f0' };
      case 'refund':
        return { icon: RotateCcw, color: '#28a745', bgColor: '#f8fff9' };
      case 'bonus':
        return { icon: Plus, color: '#ffc107', bgColor: '#fffdf0' };
      default:
        return { icon: Plus, color: '#666', bgColor: '#f8f9fa' };
    }
  };

  const formatAmount = (amount) => {
    return amount > 0 ? `+${amount.toLocaleString()}` : amount.toLocaleString();
  };

  // 필터링된 데이터
  const filteredData = historyData.filter(item => {
    // Type filter
    if (selectedType !== 'all' && item.type !== selectedType) return false;

    // Period filter
    if (selectedPeriod !== 'all') {
      const itemDate = new Date(item.date);
      const now = new Date();
      

      // Invalid Date 체크
      if (isNaN(itemDate.getTime())) {
        console.warn('Invalid Date 발견:', item.date);
        return false;
      }
      
      switch (selectedPeriod) {
        case '1week':
          if (itemDate < new Date(now - 7 * 24 * 60 * 60 * 1000)) return false;
          break;
        case '1month':
          if (itemDate < new Date(now - 30 * 24 * 60 * 60 * 1000)) return false;
          break;
        case '3months':
          if (itemDate < new Date(now - 90 * 24 * 60 * 60 * 1000)) return false;
          break;
      }
    }

    return true;
  });

  // 로딩 상태
  if (isLoading) {
    return (
      <>
        <div className="container px-0">
          <CommonGoalHeader title="포인트 이용내역" />
        </div>
        <div className="container">
          <BottomNavigation />
        </div>
        <div className="container px-0" style={{ backgroundColor: '#fff' }}>
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '1rem', color: '#666' }}>데이터를 불러오는 중...</div>
          </div>
        </div>
      </>
    );
  }

  // 에러 상태
  if (error) {
    return (
      <>
        <div className="container px-0">
          <CommonGoalHeader title="포인트 이용내역" />
        </div>
        <div className="container">
          <BottomNavigation />
        </div>
        <div className="container px-0" style={{ backgroundColor: '#fff' }}>
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '1rem', color: '#dc3545', marginBottom: '1rem' }}>{error}</div>
            <button 
              onClick={() => window.location.reload()} 
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#26bba5',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              다시 시도
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="container px-0">
        <CommonGoalHeader title="포인트 이용내역" />
      </div>
      <div className="container">
        <BottomNavigation />
      </div>
      <div className="container px-0" style={{ backgroundColor: '#fff'}}>


        <div style={{ padding: '1rem', fontFamily: 'sans-serif' }}>
          {/* 현재 잔액 */}
          <div style={{
            backgroundColor: '#26bba5',
            borderRadius: '12px',
            padding: '1.5rem',
            marginBottom: '1.5rem',
            color: 'white',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '0.9rem',
              opacity: 0.9,
              marginBottom: '0.5rem'
            }}>
              현재 포인트 잔액
            </div>
            <div style={{
              fontSize: '2.2rem',
              fontWeight: 'bold'
            }}>
              {currentBalance.toLocaleString()}P
            </div>
          </div>

          {/* 필터 */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{
              display: 'flex',
              gap: '0.5rem',
              marginBottom: '1rem',
              flexWrap: 'wrap'
            }}>
              <Calendar style={{ width: '16px', height: '16px', color: '#666', marginTop: '2px' }} />
              <span style={{ fontSize: '0.9rem', fontWeight: '500', color: '#666' }}>기간</span>
            </div>

            <div style={{
              display: 'flex',
              gap: '0.5rem',
              marginBottom: '1rem',
              flexWrap: 'wrap'
            }}>
              {periods.map(period => (
                <button
                  key={period.value}
                  onClick={() => setSelectedPeriod(period.value)}
                  style={{
                    padding: '0.5rem 1rem',
                    border: selectedPeriod === period.value ? '2px solid #26bba5' : '1px solid #eee',
                    borderRadius: '20px',
                    backgroundColor: selectedPeriod === period.value ? '#f0fffe' : '#fff',
                    color: selectedPeriod === period.value ? '#26bba5' : '#666',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    fontWeight: selectedPeriod === period.value ? 'bold' : 'normal'
                  }}
                >
                  {period.label}
                </button>
              ))}
            </div>

            <div style={{
              display: 'flex',
              gap: '0.5rem',
              marginBottom: '1rem',
              flexWrap: 'wrap'
            }}>
              <Filter style={{ width: '16px', height: '16px', color: '#666', marginTop: '2px' }} />
              <span style={{ fontSize: '0.9rem', fontWeight: '500', color: '#666' }}>유형</span>
            </div>

            <div style={{
              display: 'flex',
              gap: '0.5rem',
              flexWrap: 'wrap'
            }}>
              {types.map(type => (
                <button
                  key={type.value}
                  onClick={() => setSelectedType(type.value)}
                  style={{
                    padding: '0.5rem 1rem',
                    border: selectedType === type.value ? '2px solid #26bba5' : '1px solid #eee',
                    borderRadius: '20px',
                    backgroundColor: selectedType === type.value ? '#f0fffe' : '#fff',
                    color: selectedType === type.value ? '#26bba5' : '#666',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    fontWeight: selectedType === type.value ? 'bold' : 'normal'
                  }}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* 내역 리스트 */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              margin: '0 0 1rem 0'
            }}>
              거래 내역 ({filteredData.length}건)
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {filteredData.map(item => {
                const typeInfo = getTypeInfo(item.type);
                const IconComponent = typeInfo.icon;

                return (
                  <div
                    key={item.id}
                    style={{
                      border: '1px solid #eee',
                      borderRadius: '12px',
                      padding: '1rem',
                      backgroundColor: '#fff'
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.5rem'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          backgroundColor: typeInfo.bgColor,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginRight: '12px'
                        }}>
                          <IconComponent style={{
                            width: '18px',
                            height: '18px',
                            color: typeInfo.color
                          }} />
                        </div>
                        <div>
                          <div style={{
                            fontWeight: '500',
                            fontSize: '0.95rem',
                            marginBottom: '2px'
                          }}>
                            {item.description}
                          </div>
                          <div style={{
                            fontSize: '0.8rem',
                            color: '#666'
                          }}>
                            {item.displayDate}
                          </div>
                        </div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div style={{
                          fontSize: '1.1rem',
                          fontWeight: 'bold',
                          color: item.amount > 0 ? '#26bba5' : '#dc3545'
                        }}>
                          {formatAmount(item.amount)}P
                        </div>
                        <div style={{
                          fontSize: '0.8rem',
                          color: '#666',
                          marginTop: '2px'
                        }}>
                          잔액 {item.balance.toLocaleString()}P
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 더보기 버튼 */}
          {/* <button
            style={{
              width: '100%',
              backgroundColor: '#f8f9fa',
              color: '#666',
              border: '1px solid #eee',
              borderRadius: '8px',
              padding: '1rem',
              fontSize: '0.9rem',
              cursor: 'pointer',
              marginBottom: '2rem'
            }}
          >
            더 많은 내역 보기 ({historyData.length - filteredData.length > 0 ? `${historyData.length - filteredData.length}건 더` : '전체 보기'})
          </button> */}

          {/* 안내 메시지 */}
          <div style={{
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            padding: '1rem',
            fontSize: '0.8rem',
            color: '#666',
            lineHeight: '1.4'
          }}>
            <strong>포인트 내역 안내</strong><br />
            • 포인트 내역은 최대 1년간 보관됩니다<br />
            • 챌린지 환급은 성공 확인 후 자동으로 처리됩니다<br />
            • 문의사항이 있으시면 고객센터로 연락해주세요
          </div>
        </div>
      </div>
    </>
  );
};

export default PointHistoryPage;
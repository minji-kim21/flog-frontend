import React, { useState } from 'react';
import { ArrowLeft, Plus, Minus, Calendar, Filter, Search, Download, Eye, EyeOff, RefreshCw, AlertCircle, TrendingUp, TrendingDown } from 'lucide-react';
import CommonGoalHeader from '../../commons/components/CommonGoalHeader';

const PointHistory = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [showBalance, setShowBalance] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // 목업 데이터 - 더 다양한 케이스 추가
  const currentBalance = 25000;
  const monthlyStats = {
    income: 18500,
    expense: 8000,
    change: +10500
  };

  const historyData = [
    {
      id: 1,
      type: 'charge',
      amount: 12500,
      description: '포인트 충전',
      date: '2024-08-18 14:30',
      balance: 25000,
      status: 'completed',
      paymentMethod: '카드 결제'
    },
    {
      id: 2,
      type: 'use',
      amount: -5000,
      description: '30일 다이어트 챌린지 참여',
      date: '2024-08-17 09:15',
      balance: 12500,
      status: 'completed',
      challengeId: 'diet_30'
    },
    {
      id: 3,
      type: 'refund',
      amount: 5000,
      description: '챌린지 성공 환급',
      date: '2024-08-15 18:22',
      balance: 17500,
      status: 'completed',
      bonus: 500
    },
    {
      id: 4,
      type: 'charge',
      amount: 5000,
      description: '포인트 충전',
      date: '2024-08-14 16:45',
      balance: 12500,
      status: 'completed',
      paymentMethod: '계좌 이체'
    },
    {
      id: 5,
      type: 'use',
      amount: -3000,
      description: '독서 챌린지 참여',
      date: '2024-08-12 11:30',
      balance: 7500,
      status: 'completed'
    },
    {
      id: 6,
      type: 'bonus',
      amount: 1000,
      description: '친구 추천 보너스',
      date: '2024-08-11 15:20',
      balance: 10500,
      status: 'completed'
    },
    {
      id: 7,
      type: 'refund',
      amount: 3000,
      description: '챌린지 성공 환급',
      date: '2024-08-08 14:20',
      balance: 9500,
      status: 'completed'
    },
    {
      id: 8,
      type: 'use',
      amount: -1500,
      description: '운동 챌린지 참여',
      date: '2024-08-05 10:30',
      balance: 6500,
      status: 'pending'
    }
  ];

  const periods = [
    { value: 'all', label: '전체' },
    { value: '1week', label: '1주일' },
    { value: '1month', label: '1개월' },
    { value: '3months', label: '3개월' }
  ];

  const types = [
    { value: 'all', label: '전체' },
    { value: 'charge', label: '충전' },
    { value: 'use', label: '사용' },
    { value: 'refund', label: '환급' }
  ];

  const getTypeInfo = (type) => {
    switch (type) {
      case 'charge':
        return { icon: Plus, color: '#26bba5', bgColor: '#f0fffe', label: '충전' };
      case 'use':
        return { icon: Minus, color: '#dc3545', bgColor: '#fff5f5', label: '사용' };
      case 'refund':
        return { icon: TrendingUp, color: '#28a745', bgColor: '#f8fff9', label: '환급' };
      case 'bonus':
        return { icon: Plus, color: '#ffc107', bgColor: '#fffdf0', label: '보너스' };
      default:
        return { icon: Plus, color: '#666', bgColor: '#f8f9fa', label: '기타' };
    }
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case 'completed':
        return { color: '#28a745', label: '완료' };
      case 'pending':
        return { color: '#ffc107', label: '처리중' };
      case 'failed':
        return { color: '#dc3545', label: '실패' };
      default:
        return { color: '#666', label: '알수없음' };
    }
  };

  const formatAmount = (amount) => {
    return amount > 0 ? `+${amount.toLocaleString()}` : amount.toLocaleString();
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const filteredData = historyData.filter(item => {
    if (selectedType !== 'all' && item.type !== selectedType) return false;
    if (searchQuery && !item.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* 헤더 */}
      <CommonGoalHeader title="포인트 이용내역" />

      <div style={{ padding: '1rem' }}>
        {/* 현재 잔액 카드 */}
        <div style={{
          backgroundColor: '#26bba5',
          borderRadius: '16px',
          padding: '1.5rem',
          marginBottom: '1rem',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.1)'
          }}></div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{
                fontSize: '0.9rem',
                opacity: 0.9,
                marginBottom: '0.5rem'
              }}>
                현재 포인트 잔액
              </div>
              <div style={{
                fontSize: '2.2rem',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                {showBalance ? `${currentBalance.toLocaleString()}P` : '****P'}
                <button
                  onClick={() => setShowBalance(!showBalance)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'white',
                    opacity: 0.8
                  }}
                >
                  {showBalance ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 월간 통계 */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '1rem',
          marginBottom: '1rem',
          border: '1px solid #eee'
        }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 'bold', margin: '0 0 1rem 0', color: '#666' }}>
            이번 달 요약
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: '#26bba5', fontSize: '1.2rem', fontWeight: 'bold' }}>
                +{monthlyStats.income.toLocaleString()}P
              </div>
              <div style={{ fontSize: '0.8rem', color: '#666' }}>적립</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: '#dc3545', fontSize: '1.2rem', fontWeight: 'bold' }}>
                -{monthlyStats.expense.toLocaleString()}P
              </div>
              <div style={{ fontSize: '0.8rem', color: '#666' }}>사용</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                color: monthlyStats.change > 0 ? '#28a745' : '#dc3545', 
                fontSize: '1.2rem', 
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}>
                {monthlyStats.change > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                {formatAmount(monthlyStats.change)}P
              </div>
              <div style={{ fontSize: '0.8rem', color: '#666' }}>변동</div>
            </div>
          </div>
        </div>

        {/* 검색 */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '1rem',
          marginBottom: '1rem',
          border: '1px solid #eee'
        }}>
          <div style={{ position: 'relative' }}>
            <Search style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '16px',
              height: '16px',
              color: '#666'
            }} />
            <input
              type="text"
              placeholder="거래 내역 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                border: '1px solid #eee',
                borderRadius: '8px',
                fontSize: '0.9rem'
              }}
            />
          </div>
        </div>

        {/* 필터 */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '1rem',
          marginBottom: '1rem',
          border: '1px solid #eee'
        }}>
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
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '1rem',
          marginBottom: '1rem',
          border: '1px solid #eee'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem'
          }}>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: 'bold',
              margin: 0
            }}>
              거래 내역
            </h3>
            <div style={{ fontSize: '0.8rem', color: '#666' }}>
              총 {filteredData.length}건
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {filteredData.map(item => {
              const typeInfo = getTypeInfo(item.type);
              const statusInfo = getStatusInfo(item.status);
              const IconComponent = typeInfo.icon;

              return (
                <div
                  key={item.id}
                  style={{
                    border: item.status === 'pending' ? '1px solid #ffc107' : '1px solid #eee',
                    borderRadius: '12px',
                    padding: '1rem',
                    backgroundColor: item.status === 'pending' ? '#fffdf0' : '#fff',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.boxShadow = 'none';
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
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: typeInfo.bgColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '12px'
                      }}>
                        <IconComponent style={{
                          width: '20px',
                          height: '20px',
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
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}>
                          <span style={{
                            fontSize: '0.8rem',
                            color: '#666'
                          }}>
                            {item.date}
                          </span>
                          <span style={{
                            fontSize: '0.75rem',
                            color: statusInfo.color,
                            backgroundColor: statusInfo.color + '20',
                            padding: '2px 6px',
                            borderRadius: '10px'
                          }}>
                            {statusInfo.label}
                          </span>
                          {item.paymentMethod && (
                            <span style={{
                              fontSize: '0.75rem',
                              color: '#666',
                              backgroundColor: '#f8f9fa',
                              padding: '2px 6px',
                              borderRadius: '10px'
                            }}>
                              {item.paymentMethod}
                            </span>
                          )}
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
                      {item.bonus && (
                        <div style={{
                          fontSize: '0.75rem',
                          color: '#ffc107',
                          marginTop: '2px'
                        }}>
                          보너스 +{item.bonus.toLocaleString()}P
                        </div>
                      )}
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
        <button
          style={{
            width: '100%',
            backgroundColor: '#fff',
            color: '#26bba5',
            border: '1px solid #26bba5',
            borderRadius: '12px',
            padding: '1rem',
            fontSize: '0.9rem',
            cursor: 'pointer',
            marginBottom: '1rem',
            fontWeight: '500'
          }}
        >
          더 많은 내역 보기 ({historyData.length - filteredData.length > 0 ? `${historyData.length - filteredData.length}건 더` : '전체 보기'})
        </button>

        {/* 안내 메시지 */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '1rem',
          fontSize: '0.8rem',
          color: '#666',
          lineHeight: '1.5',
          border: '1px solid #eee'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '0.5rem',
            color: '#26bba5'
          }}>
            <AlertCircle size={16} />
            <strong>포인트 내역 안내</strong>
          </div>
          • 포인트 내역은 최대 1년간 보관됩니다<br />
          • 챌린지 환급은 성공 확인 후 자동으로 처리됩니다<br />
          • 처리중인 거래는 24시간 이내에 완료됩니다<br />
          • 문의사항이 있으시면 고객센터로 연락해주세요
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default PointHistory;
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, Users, CreditCard, Smartphone, Building2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import CommonGoalHeader from '../../commons/components/CommonGoalHeader';
import usePointService from '../service/PointService';
import useChallenge from '../../challenge/service/Challenge';
import useParticipationService from '../../participation/service/ParticipationService';
import PaymentConfirmModal from '../../commons/components/PaymentConfirmModal';

export default function ChallengePaymentPage() {
  const { challengeId } = useParams();
  const navigate = useNavigate();
  const { getCurrentPoint } = usePointService();
  const { getChallengeById } = useChallenge();
  const { joinChallenge } = useParticipationService();
  const [agreed, setAgreed] = useState(false);
  const [challengeData, setChallengeData] = useState(null);
  const [userBalance, setUserBalance] = useState(0);
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [processing, setProcessing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const hasEnoughPoints = userBalance >= (challengeData?.feePoint || 0);
  const shortageAmount = (challengeData?.feePoint || 0) - userBalance;

  const paymentMethods = [
    { id: 'card', name: '신용/체크카드', icon: CreditCard },
    { id: 'phone', name: '휴대폰 결제', icon: Smartphone },
    { id: 'bank', name: '계좌이체', icon: Building2 }
  ];

  useEffect(() => {
    if (!challengeId) {
      alert('잘못된 접근입니다.');
      navigate(-1);
      return;
    }

    fetchChallengeData();
    fetchUserBalance();
  }, [challengeId]);

  // 챌린지 정보 조회
  const fetchChallengeData = async () => {
    try {
      const response = await getChallengeById(challengeId);
      console.log('챌린지 정보:', response.data.challenge);
      setChallengeData(response.data.challenge);
    } catch (error) {
      console.error('챌린지 정보 조회 실패:', error);
      alert('챌린지 정보를 불러올 수 없습니다.');
      navigate(-1);
    }
  };

  // 사용자 포인트 잔액 조회
  const fetchUserBalance = async () => {
    try {
      const response = await getCurrentPoint();
      setUserBalance(response.balance || 0);
    } catch (error) {
      console.error('포인트 조회 실패:', error);
      alert('포인트 정보를 불러올 수 없습니다.');
      setUserBalance(0);
    } finally {
      setLoading(false);
    }
  };
  const handleJoinClick = () => {
    if (!agreed || processing) return; // 비활성 조건 가드
    setConfirmOpen(true);
  };
  const handleConfirm = async () => {
    try {
      setConfirmLoading(true);
      await handlePayment();           // 기존 결제 로직 호출
      setConfirmOpen(false);
    } finally {
      setConfirmLoading(false);
    }
  };
  // 결제 처리 (백엔드에서 참여시 결제까지 한번에 처리)
  const handlePayment = async () => {
    try {
      setProcessing(true);

      // 챌린지 참여 (백엔드에서 포인트 차감까지 처리)
      const result = await joinChallenge(challengeId);

      if (result.success) {
        // 남은 포인트 계산 (결제 전 클라 기준)
        const usedPoints = Math.min(userBalance, challengeData?.feePoint || 0);
        const remainingBalance = Math.max(0, userBalance - usedPoints);
        // 성공 페이지로 이동
        navigate('/goal/challenge/payment/success', {
          state: {            
            challengeTitle: challengeData?.title || '챌린지',
            feePoint: challengeData?.feePoint || 0,
            startDate: challengeData?.startDate,
            endDate: challengeData?.endDate,
            participantCount: challengeData?.currentParticipants ?? 0,
            remainingBalance,
            mainImg: challengeData?.mainImg // 선택
          }
        });
      } else {
        throw new Error(result.message || '참여 등록에 실패했습니다.');
      }

    } catch (error) {
      console.error('참여 실패:', error);
      alert(`참여 처리 중 오류가 발생했습니다: ${error.message}`);
    } finally {
      setProcessing(false);
    }
  };

  // 로딩 상태 처리
  if (loading || !challengeData) {
    return (
      <div className="container px-0" style={{ backgroundColor: '#fff', minHeight: '100vh' }}>
        <CommonGoalHeader title="챌린지 참여" />
        <div style={{
          padding: '2rem',
          textAlign: 'center',
          fontSize: '1.1rem',
          color: '#666'
        }}>
          로딩 중...
        </div>
      </div>
    );
  }

  return (
    <div className="container px-0" style={{ backgroundColor: '#fff', minHeight: '100vh' }}>
      {/* 헤더 */}
      <CommonGoalHeader title="챌린지 참여" />

      <div style={{ padding: '1rem', fontFamily: 'sans-serif' }}>
        {/* 챌린지 정보 */}
        <div style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '1.5rem',
          marginBottom: '1.5rem'
        }}>
          <h2 style={{
            fontSize: '1.3rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
            margin: '0 0 1rem 0',
            color: '#484848'
          }}>
            {challengeData.title}
          </h2>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            fontSize: '0.9rem',
            color: '#666'
          }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Calendar style={{ width: '16px', height: '16px', marginRight: '8px' }} />
              <span>참여기간 : {challengeData.startDate} ~ {challengeData.endDate}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Clock style={{ width: '16px', height: '16px', marginRight: '8px' }} />
              <span>인증시각 : 00:00 ~ 23:59</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Users style={{ width: '16px', height: '16px', marginRight: '8px' }} />
              <span>{challengeData.currentParticipants}명 참여 중</span>
            </div>
          </div>
        </div>

        {/* 현재 포인트 잔액 */}
        <div style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '1rem',
          marginBottom: '1.5rem'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '0.5rem'
          }}>
            <span style={{ fontWeight: 'bold' }}>보유 포인트</span>
            <span style={{
              backgroundColor: '#26bba5',
              color: 'white',
              fontWeight: 'bold',
              padding: '0.1rem 0.4rem',
              borderRadius: '4px',
              fontSize: '0.8rem'
            }}>
              {userBalance.toLocaleString()} P
            </span>
          </div>
          <p style={{ fontSize: '0.875rem', margin: 0, color: '#666' }}>
            챌린지 참여 시 예치금이 차감됩니다
          </p>
        </div>

        {/* 예치금 정보 */}
        <div style={{
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          padding: '1.5rem',
          marginBottom: '1.5rem'
        }}>
          <h3 style={{
            fontSize: '1.1rem',
            fontWeight: 'bold',
            marginBottom: '0.5rem',
            margin: '0 0 0.5rem 0'
          }}>
            예치금 안내
          </h3>
          <p style={{
            fontSize: '0.9rem',
            color: '#666',
            marginBottom: '1rem',
            margin: '0 0 1rem 0',
            lineHeight: '1.4'
          }}>
            시작 전에 예치금을 걸면, 챌린지 달성률에 따라 환급해드려요!
          </p>
          <div style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#26bba5',
            textAlign: 'center'
          }}>
            {challengeData.feePoint?.toLocaleString() || '0'}원
          </div>
        </div>

        {/* 결제 정보 */}
        <div style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '1rem',
          marginBottom: '1.5rem'
        }}>
          <h3 style={{
            fontSize: '1rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
            margin: '0 0 1rem 0'
          }}>
            결제 정보
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#666', fontSize: '0.9rem' }}>참가 예치금</span>
              <span style={{ fontWeight: '500' }}>{challengeData.feePoint?.toLocaleString() || '0'}원</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#666', fontSize: '0.9rem' }}>사용 포인트</span>
              <span style={{ fontWeight: '500', color: '#dc3545' }}>
                -{Math.min(userBalance, challengeData.feePoint || 0).toLocaleString()}P
              </span>
            </div>

            {!hasEnoughPoints && (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#666', fontSize: '0.9rem' }}>추가 필요 금액</span>
                <span style={{ fontWeight: '500', color: '#dc3545' }}>
                  {shortageAmount.toLocaleString()}원
                </span>
              </div>
            )}

            <div style={{
              borderTop: '1px solid #eee',
              paddingTop: '0.5rem',
              marginTop: '0.5rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>총 결제 금액</span>
                <span style={{
                  fontWeight: 'bold',
                  fontSize: '1.1rem',
                  color: hasEnoughPoints ? '#26bba5' : '#dc3545'
                }}>
                  {hasEnoughPoints ? '0원' : `${shortageAmount.toLocaleString()}원`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 결제 수단 (포인트 부족시만) */}
        {!hasEnoughPoints && (
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              margin: '0 0 1rem 0'
            }}>
              결제 수단
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {paymentMethods.map(method => {
                const IconComponent = method.icon;
                return (
                  <div
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    style={{
                      padding: '0.75rem',
                      border: selectedPayment === method.id ? '2px solid #26bba5' : '1px solid #eee',
                      borderRadius: '8px',
                      backgroundColor: selectedPayment === method.id ? '#f0fffe' : '#fff',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <IconComponent style={{
                        width: '20px',
                        height: '20px',
                        marginRight: '12px',
                        color: selectedPayment === method.id ? '#26bba5' : '#666'
                      }} />
                      <span style={{
                        fontWeight: selectedPayment === method.id ? 'bold' : 'normal',
                        color: selectedPayment === method.id ? '#26bba5' : '#333'
                      }}>
                        {method.name}
                      </span>
                    </div>
                    {selectedPayment === method.id && (
                      <div style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        backgroundColor: '#26bba5',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '12px'
                      }}>
                        ✓
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 이용약관 */}
        <div style={{
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          padding: '1rem',
          marginBottom: '1.5rem',
          fontSize: '0.8rem',
          color: '#666',
          lineHeight: '1.4'
        }}>
          <div style={{ marginBottom: '0.5rem' }}>
            {/* <input type="checkbox" id="terms" style={{ marginRight: '8px' }} />
            <label htmlFor="terms">결제 조건 및 서비스 약관에 동의합니다</label> */}
            <input
              type="checkbox"
              id="terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              style={{ marginRight: '8px' }}
            />
            <label htmlFor="terms">결제 조건 및 서비스 약관에 동의합니다</label>
          </div>
          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem' }}>
            <span style={{ color: '#26bba5', textDecoration: 'underline', cursor: 'pointer' }}>
              챌린지 규정
            </span>
            <span style={{ color: '#26bba5', textDecoration: 'underline', cursor: 'pointer' }}>
              환급 규정
            </span>
            <span style={{ color: '#26bba5', textDecoration: 'underline', cursor: 'pointer' }}>
              이용약관
            </span>
          </div>
        </div>

        {/* 참여/결제 버튼 */}
        <button
          style={{
            width: '100%',
            backgroundColor: !agreed
              ? '#adb5bd' // 회색
              : hasEnoughPoints
                ? '#26bba5'
                : '#dc3545',
            color: 'white',
            fontWeight: 'bold',
            padding: '1rem',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: (!agreed || processing) ? 'not-allowed' : 'pointer',
            opacity: (!agreed || processing) ? 0.6 : 1,
            marginBottom: '1rem'
          }}
          onClick={handleJoinClick}
          disabled={!agreed || processing}
        >
          {processing
            ? '처리 중...'
            : hasEnoughPoints
              ? '보유 포인트로 바로 참가하기'
              : `${shortageAmount.toLocaleString()}원 충전 후 참가하기`}
        </button>

        {/* <button
          style={{
            width: '100%',
            backgroundColor: hasEnoughPoints ? '#26bba5' : '#dc3545',
            color: 'white',
            fontWeight: 'bold',
            padding: '1rem',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: processing ? 'not-allowed' : 'pointer',
            opacity: processing ? 0.7 : 1,
            marginBottom: '1rem'
          }}
          onClick={handlePayment}
          disabled={processing}
        >
          {processing ? '처리 중...' :
            hasEnoughPoints ? '보유 포인트로 바로 참가하기' :
              `${shortageAmount.toLocaleString()}원 충전 후 참가하기`}
        </button> */}

        {/* 안내 메시지 */}
        <div style={{
          backgroundColor: 'rgb(248, 249, 250)',
          border: '1px solid rgb(248, 249, 250)',
          borderRadius: '8px',
          padding: '1rem',
          fontSize: '0.8rem',
          color: 'rgb(102, 102, 102)',
          lineHeight: '1.4'
        }}>
          <strong>참여 안내</strong><br />
          • 챌린지 시작 후 중도 포기 시 예치금은 환급되지 않습니다<br />
          • 목표 달성률에 따라 예치금이 차등 환급됩니다<br />
          • 챌린지 시작 전까지 참여를 취소할 수 있습니다
        </div>
      </div>
      <PaymentConfirmModal
        open={confirmOpen}
        onClose={() => !confirmLoading && setConfirmOpen(false)}
        onConfirm={handleConfirm}
        loading={confirmLoading}
        feePoint={challengeData.feePoint}
        hasEnoughPoints={hasEnoughPoints}
        shortageAmount={shortageAmount}
        note={
          hasEnoughPoints
            ? '결제(예치금 차감)는 참가와 동시에 진행됩니다. 시작 전 취소 시 전액 환불됩니다.'
            : '부족분 충전 후 참가가 진행됩니다. 시작 전 취소 시 전액 환불됩니다.'
        }
      />
    </div>
  );
};

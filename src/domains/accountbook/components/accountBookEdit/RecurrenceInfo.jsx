import React from 'react';
import PropTypes from 'prop-types';
import SvgRepeat from '../../../../commons/icons/Repeat';
import './css/RecurrenceInfo.css';

const RecurrenceInfo = ({ 
  isRecurring, 
  recurrenceType, 
  recurrenceCount,      // 이것이 총 반복 횟수 (모든 관련 거래에서 동일)
  currentRecurrenceIndex,
  memo,
  createdOccurrences    // 이것은 거래 순번 (1, 2, 3...)
}) => {
  console.log('=== RecurrenceInfo props ===');
  console.log('recurrenceCount:', recurrenceCount, typeof recurrenceCount); // 총 반복횟수
  console.log('createdOccurrences:', createdOccurrences, typeof createdOccurrences); // 거래 순번
  console.log('currentRecurrenceIndex:', currentRecurrenceIndex, typeof currentRecurrenceIndex);
  console.log('isRecurring:', isRecurring);
  console.log('recurrenceType:', recurrenceType);
  console.log('memo:', memo);
  console.log('============================');
  
  // isRecurring이 true이고 currentRecurrenceIndex가 있으면 표시
  if (!isRecurring || !currentRecurrenceIndex) {
    console.log('RecurrenceInfo not showing because:', { isRecurring, currentRecurrenceIndex });
    return null;
  }

  // 메모에서 실제 거래 내용을 추출하는 함수
  const getTransactionName = () => {
    if (!memo) return '거래';
    
    // (반복)이나 (자동반복) 제거
    let cleanMemo = memo.replace(/\s*\(반복\)$/g, '').replace(/\s*\(자동반복\)$/g, '');
    
    return cleanMemo || '거래';
  };

  // 반복 타입을 한국어로 변환
  const getRecurrenceTypeText = (type) => {
    if (!type) return '반복';
    switch (type.toString().toUpperCase()) {
      case 'WEEKLY': return '매주';
      case 'MONTHLY': return '매월';
      case 'YEARLY': return '매년';
      default: return '반복';
    }
  };

  const recurrenceText = getRecurrenceTypeText(recurrenceType);
  const transactionName = getTransactionName();
  
  // 디버깅용 로그 추가
  console.log('RecurrenceInfo currentRecurrenceIndex 상세:', {
    currentRecurrenceIndex,
    type: typeof currentRecurrenceIndex,
    asString: String(currentRecurrenceIndex),
    recurrenceCount,
    recurrenceText,
    transactionName,
    memo
  });
  
  // 텍스트 구성 - createdOccurrences를 기준으로 표시
  // 0 = 최초 거래, 1,2,3... = 반복 순번
  const displayText = createdOccurrences === 0 
    ? `${transactionName} - 최초 거래입니다.`
    : `${transactionName} - ${createdOccurrences}번째 반복입니다.`;
  
  console.log('Final display text:', displayText);
  
  return (
    <div className="recurrence-info-container">
      <div className="row align-items-center mb-3">
        <div className="col-auto">
          <SvgRepeat width={20} height={20} color="rgb(105, 105, 105)" />
        </div>
        <div className="col">
          <span className="recurrence-info-label">반복 정보</span>
        </div>
      </div>
      
      <div className="recurrence-info-details">
        <div style={{ 
          padding: '12px', 
          backgroundColor: '#e6f7ff', 
          border: '1px solid #91d5ff',
          borderRadius: '6px'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            color: '#1890ff',
            fontSize: '14px',
            fontWeight: 'bold'
          }}>
            🔄 반복 거래 (총 {recurrenceCount}회 설정)
          </div>
          <div style={{ 
            fontSize: '14px', 
            color: '#333',
            marginTop: '6px'
          }}>
            {displayText}
          </div>
          <div style={{ 
            fontSize: '12px', 
            color: '#666',
            marginTop: '4px'
          }}>
            {createdOccurrences === 0
              ? "반복 설정이 적용된 최초 거래입니다."
              : "원본 거래의 반복 설정에 따라 자동으로 생성된 거래입니다."
            }
          </div>
        </div>
      </div>
    </div>
  );
};

RecurrenceInfo.propTypes = {
  isRecurring: PropTypes.bool,
  recurrenceType: PropTypes.string,
  recurrenceCount: PropTypes.number,        // 총 반복 횟수 (모든 관련 거래에서 동일)
  currentRecurrenceIndex: PropTypes.number,
  memo: PropTypes.string,
  createdOccurrences: PropTypes.number,     // 거래 순번 (1, 2, 3...)
};

export default RecurrenceInfo;

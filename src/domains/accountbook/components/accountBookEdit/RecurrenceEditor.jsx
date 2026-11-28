import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Modal, InputNumber, Space, Typography, Divider } from 'antd';
import SvgRepeat from '../../../../commons/icons/Repeat';
import RecurrenceGrid from './RecurrenceGrid';
import './css/RecurrenceEditor.css';

const { Text } = Typography;

const recurrenceOptions = ['반복없음', '매주', '매월', '매년'];

const RecurrenceEditor = ({ 
  value, 
  onChange, 
  recurrenceCount, 
  onRecurrenceCountChange,
  isRecurring,
  currentRecurrenceIndex,
  memo // memo prop 추가
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tempSelectedValue, setTempSelectedValue] = useState(value || '반복없음');
  const [tempRecurrenceCount, setTempRecurrenceCount] = useState(recurrenceCount || 0);

  // null 값들을 적절한 기본값으로 처리
  const safeValue = value || '반복없음';
  const safeRecurrenceCount = recurrenceCount || 0;
  const safeCurrentRecurrenceIndex = currentRecurrenceIndex || 0;
  const safeIsRecurring = Boolean(isRecurring);

  // 메모에서 실제 거래 내용을 추출하는 함수
  const getTransactionName = () => {
    if (!memo) return '거래';
    
    // (반복)이나 (자동반복) 제거
    let cleanMemo = memo.replace(/\s*\(반복\)$/g, '').replace(/\s*\(자동반복\)$/g, '');
    
    return cleanMemo || '거래';
  };

  // 반복 유형별 최대 제한 설정
  const getMaxCountForType = (recurrenceType) => {
    switch (recurrenceType) {
      case '매주': return 52; // 주간 최대 52회 (1년)
      case '매월': return 12; // 월간 최대 12회 (1년)
      case '매년': return 5;  // 연간 최대 5회 (5년)
      default: return 100;
    }
  };

  const getMaxCountText = (recurrenceType) => {
    switch (recurrenceType) {
      case '매주': return '최대 52회 (1년)';
      case '매월': return '최대 12회 (1년)';
      case '매년': return '최대 5회 (5년)';
      default: return '';
    }
  };

  const maxCount = getMaxCountForType(safeValue);
  const maxCountText = getMaxCountText(safeValue);

  const handleSelect = (newValue) => {
    setTempSelectedValue(newValue);
    
    // 반복없음으로 설정시 반복 횟수도 초기화
    if (newValue === '반복없음') {
      setTempRecurrenceCount(0);
    } else {
      // 반복 설정시 기본값이 없거나 0이면 1로 설정
      if (tempRecurrenceCount <= 0) {
        setTempRecurrenceCount(1);
      }
    }
  };

  const handleModalOk = () => {
    // 실제 변경사항 적용
    try {
      onChange(tempSelectedValue);
    } catch (error) {
      console.error('Error calling onChange:', error);
    }
    
    // 반복없음으로 설정시 추가 옵션들 초기화
    if (tempSelectedValue === '반복없음') {
      onRecurrenceCountChange && onRecurrenceCountChange(0);
    } else {
      onRecurrenceCountChange && onRecurrenceCountChange(tempRecurrenceCount);
    }
    
    setIsModalOpen(false);
  };

  const handleModalCancel = () => {
    // 취소시 임시 값들을 원래 값으로 복원
    setTempSelectedValue(safeValue);
    setTempRecurrenceCount(safeRecurrenceCount);
    setIsModalOpen(false);
  };

  const handleModalOpen = () => {
    // 모달 열 때 임시 값들을 현재 값으로 초기화
    setTempSelectedValue(safeValue);
    setTempRecurrenceCount(safeRecurrenceCount);
    setIsModalOpen(true);
  };

  const getDisplayText = () => {
    // 반복 중인 거래인 경우 (currentRecurrenceIndex가 0이어도 유효한 값으로 처리)
    if (safeIsRecurring && safeCurrentRecurrenceIndex > 0 && safeValue !== '반복없음') {
      const displayIndex = safeCurrentRecurrenceIndex;
      if (safeRecurrenceCount > 0) {
        // 반복 1회인 경우 특별 처리
        if (safeRecurrenceCount === 1) {
          return `${safeValue} (반복 설정 적용됨)`;
        }
        return `${safeValue} (${displayIndex}/${safeRecurrenceCount}번째 반복)`;
      } else {
        return `${safeValue} (${displayIndex}번째 반복)`;
      }
    }
    
    // 일반 거래 또는 원본 반복 거래인 경우
    if (safeValue === '반복없음') return safeValue;
    
    let text = safeValue;
    if (safeRecurrenceCount > 0) {
      text += ` (${safeRecurrenceCount}번)`;
    }
    return text || '반복없음';
  };

return (
    <>
      <div className="row align-items-center mb-2 gap-2">
        <div className="col-auto">
          <SvgRepeat width={20} height={20} color="rgb(105, 105, 105)" />
        </div>
        <div className="col ps-0">
          <div
            className="form-control text-start"
            onClick={handleModalOpen}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setIsModalOpen(true)}
            style={{
              border: "none",
              backgroundColor: "transparent",
              fontSize: "1rem",
              color: "rgb(105, 105, 105)",
              cursor: "pointer",
              padding: "0.375rem 0.75rem"
            }}
          >
            {getDisplayText()}
          </div>
        </div>
      </div>

      <Modal
        title={isRecurring ? "반복 거래 정보" : "반복 설정"}
        open={isModalOpen}
        onCancel={handleModalCancel}
        onOk={handleModalOk}
        centered
        width={450}
        zIndex={9999}
      >
        {safeIsRecurring && safeCurrentRecurrenceIndex > 0 && (
          <>
            <div style={{ 
              padding: '12px', 
              backgroundColor: '#e6f7ff', 
              border: '1px solid #91d5ff',
              borderRadius: '6px',
              marginBottom: '16px'
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                color: '#1890ff',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                🔄 현재 반복 중인 거래입니다
              </div>
              <div style={{ 
                fontSize: '12px', 
                color: '#666',
                marginTop: '4px'
              }}>
                {/* 반복 1회인 경우 특별 처리 */}
                {safeRecurrenceCount === 1 
                  ? `${getTransactionName()} 반복 설정이 적용된 최초 거래입니다.`
                  : `${getTransactionName()} ${safeCurrentRecurrenceIndex}/${safeRecurrenceCount}번째 반복입니다.`}
              </div>
            </div>
            <Divider />
          </>
        )}
        
        <RecurrenceGrid
          options={recurrenceOptions}
          selectedValue={tempSelectedValue}
          onSelect={handleSelect}
        />
        
        {tempSelectedValue !== '반복없음' && (
          <>
            <Divider />
            <Space direction="vertical" style={{ width: '100%' }}>
              <div>
                <Text strong>반복 횟수 설정</Text>
                <div style={{ marginTop: 8 }}>
                  <InputNumber
                    placeholder="반복 횟수"
                    value={tempRecurrenceCount || 1}
                    onChange={(value) => setTempRecurrenceCount(value)}
                    min={1}
                    max={getMaxCountForType(tempSelectedValue)}
                    style={{ width: 120 }}
                    addonAfter="번"
                  />
                  {getMaxCountText(tempSelectedValue) && (
                    <Text 
                      type="secondary" 
                      style={{ fontSize: '12px', marginLeft: 12 }}
                    >
                      {getMaxCountText(tempSelectedValue)}
                    </Text>
                  )}
                </div>
              </div>
            </Space>
          </>
        )}
      </Modal>
    </>
  );
};


RecurrenceEditor.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  recurrenceCount: PropTypes.number,
  onRecurrenceCountChange: PropTypes.func,
  isRecurring: PropTypes.bool,
  currentRecurrenceIndex: PropTypes.number,
  memo: PropTypes.string,
};

export default RecurrenceEditor;
import React from 'react';
import { message } from 'antd';
import { saveBudgetGoalForMonth } from '../services/budgetService';
import { calculateAchievementRate } from '../services/budgetUtils';
import SvgSuperHappyFlog from '../../../../commons/icons/SuperHappyFlog';
import SvgHappyFlog from '../../../../commons/icons/HappyFlog';
import SvgSadFlog from '../../../../commons/icons/SadFlog';
import SvgSuperSadFlog from '../../../../commons/icons/SuperSadFlog';
import superHappyFlogImg from '../../../../assets/superHappyFlog.png';
import happyFlogImg from '../../../../assets/happyFlog.png';
import sadFlogImg from '../../../../assets/sadFlog.png';
import superSadFlogImg from '../../../../assets/superSadFlog.png';

const MonthlyBudgetGoalSetting = ({ goalAmount = 0, onGoalChange, currentAmount = 0, editable = true, targetMonth }) => {
  const handleInputChange = (e) => {
    const value = e.target.value.replaceAll(',', '');
    // 음수를 허용하는 정규식으로 변경합니다.
    // (선택적 마이너스 기호, 그 뒤에 오는 0개 이상의 숫자)
    if (/^-?\d*$/.test(value)) {
      onGoalChange(Number(value));
    }
  };

  const handleSave = async () => {
    if (!targetMonth) {
      message.error('목표를 저장할 월 정보가 없습니다.');
      return;
    }
    try {
      await saveBudgetGoalForMonth(goalAmount, targetMonth);
      message.success('목표 저축 예산이 저장되었습니다.');
    } catch (error) {
      message.error('목표 저축 예산 저장에 실패했습니다.');
    }
  };

  if (editable) {
    // --- 설정 페이지 UI ---
    return (
      <div className="p-3 my-3 border rounded bg-light">
        <h6 className="mb-3">월 목표 저축 예산 설정</h6>
        <div className="input-group">
          <input
            type="text"
            className="form-control text-end"
            value={goalAmount.toLocaleString()}
            onChange={handleInputChange}
            placeholder="예) 1,000,000"
          />
          <span className="input-group-text">원</span>
        </div>
        <button className="btn btn-primary w-100 mt-3" onClick={handleSave}>
          저장하기
        </button>
      </div>
    );
  }

  // --- 홈 요약 카드 UI ---
  const achievementRate = calculateAchievementRate(currentAmount, goalAmount);

  // 달성률 값에 따라 색상을 구간별로 스냅합니다. (하위 구간 타이트, 상위 구간 넉넉)
  // 0–24%: 레드, 25–49%: 앰버, 50–79%: 블루, ≥80%: 그린
  const getRateColor = (rate) => {
    const r = Math.max(0, Number(rate) || 0);
    if (r >= 80) return '#10B981';                 // 초록 (거의 달성/달성)
    if (r >= 50) return 'rgba(3, 106, 196, 1)';    // 파랑 (중반)
    if (r >= 25) return '#D97706';                 // 앰버 (초중반)
    return 'rgba(197, 24, 24, 1)';                 // 빨강 (시작)
  };

  const rateColor = getRateColor(achievementRate);

  // 달성률에 따라 표시할 아이콘을 결정합니다. (하위 구간 타이트, 상위 구간 넉넉)
  // 0–24%: 매우슬픔, 25–49%: 슬픔, 50–79%: 기쁨, ≥80%: 매우기쁨
  const getAchievementIcon = (rate) => {
    const r = Math.max(0, Number(rate) || 0);

    if (r >= 80) {
      return <span><img src={superHappyFlogImg} width='20em' height='20em' /></span>; // 매우기쁨
    }
    if (r >= 50) {
      return <span><img src={happyFlogImg} width='20em' height='20em' /></span>;      // 기쁨
    }
    if (r >= 25) {
      return <span><img src={sadFlogImg} width='20em' height='20em' /></span>;        // 슬픔(뉴트럴~약간 긍정)
    }
    // 0–24%
    return <span><img src={superSadFlogImg} width='20em' height='20em' /></span>;     // 매우슬픔
  };

  return (
    <div>
      <div className="row mb-1">
        <div className="col text-center" style={{ fontSize: "0.7rem" }}>
          <span>월 목표 저축 예산</span>
        </div>
      </div>
      <div className="row mb-1">
        <div className="col text-center text-dark" style={{ fontSize: "0.7rem" }}>
          {goalAmount >= 0 ? '+' : ''}{goalAmount.toLocaleString()}원
        </div>
      </div>
      <div className="row">
        <div
          className="col d-flex justify-content-center align-items-center fw-bold"
          style={{ fontSize: "0.7rem", color: rateColor }}
        >
          {getAchievementIcon(achievementRate)}
          <span className="ms-1">{achievementRate > 0 ? '+' : ''}{achievementRate}%</span>
        </div>
      </div>
    </div>
  );
};

export default MonthlyBudgetGoalSetting;
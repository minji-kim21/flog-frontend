export const calculateAchievementRate = (currentAmount, goal) => {
  if (goal > 0) {
    // 저축 목표 (양수): 목표 대비 총 달성률을 계산합니다.
    // 100%가 목표 달성을 의미하며, 잔액이 음수여도 동일한 공식을 적용하여 일관성을 유지합니다.
    return Math.round((currentAmount / goal) * 100);
  } else if (goal < 0) {
    // 부채 한도 목표 (음수): (현재 잔액에서 목표까지의 거리 / 0에서 목표까지의 거리) * 100
    // 분모가 0이 되는 것을 방지합니다.
    return Math.round(((currentAmount - goal) / -goal) * 100);
  } else { // goal === 0
    // 손익분기 목표 (0): 0 이상이면 100% 달성, 음수이면 0% 달성으로 단순화합니다.
    return currentAmount >= 0 ? 100 : 0;
  }
};
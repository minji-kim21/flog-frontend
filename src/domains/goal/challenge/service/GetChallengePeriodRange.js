// 날짜 포맷 함수: 2025. 08. 01 형태
function formatDate(date) {
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).replace(/\. /g, '. ').replace(/\.$/, '');
}

// 시작일과 기간(일수)을 받아 종료일 포함 문자열 반환
export default function getChallengePeriodRange(startDate, dayCount) {
  if (!startDate || !dayCount) return '';

  const start = new Date(startDate);
  const end = new Date(start);
  end.setDate(start.getDate() + dayCount - 1);

  return `${formatDate(start)} ~ ${formatDate(end)}`;
}
export function getDday(startDate) {
  const today = new Date();
  const start = new Date(startDate);

  // 시/분/초 초기화 (로컬 기준)
  today.setHours(0, 0, 0, 0);
  start.setHours(0, 0, 0, 0);

  const diff = Math.ceil((start - today) / (1000 * 60 * 60 * 24));

  if (diff > 0) return `D-${diff}`;
  if (diff === 0) return "D-DAY";
  return `D+${Math.abs(diff)}`;
}
// export function getDday(startDate) {
//   const today = new Date();
//   const start = new Date(startDate);
//   const diff = Math.ceil((start - today) / (1000 * 60 * 60 * 24));

//   if (diff > 0) return `D-${diff}`;
//   if (diff === 0) return "D-DAY";
//   return `D+${Math.abs(diff)}`;
// }

// 📌 요일 포함된 날짜 포맷: "8. 5 (화)"
export function formatDateWithDay(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("ko-KR", {
    month: "numeric",
    day: "numeric",
    weekday: "short",
  });
}

// 📌 dayCount -> '1주 동안' 등의 라벨 반환
export function getDurationLabel(dayCount) {
  const labelMap = {
    3: "3일 동안",
    5: "5일 동안",
    7: "1주 동안",
    10: "10일 동안",
    14: "2주 동안"
  };
  return labelMap[dayCount] || `${dayCount}일 동안`;
}

export function calcDayCount(startDate, endDate) {
  const s = new Date(startDate);
  const e = new Date(endDate);
  return Math.ceil((e - s) / (1000 * 60 * 60 * 24)) + 1;
}
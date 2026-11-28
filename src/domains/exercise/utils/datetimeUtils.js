// src/utils/datetimeUtils.js

export const formatDate = (dateObj) => {
    if (!dateObj) return '';
    return dateObj.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).replace(/\. /g, '-').replace(/\.$/, '');
};

export const formatTimeForDisplay = (timeString) => {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':').map(Number);
    return `${hours}시 ${minutes}분`;
};

export const getCurrentTimeString = (dateObj = new Date()) => {
    const currentHours = String(dateObj.getHours()).padStart(2, '0');
    const currentMinutes = String(dateObj.getMinutes()).padStart(2, '0');
    return `${currentHours}:${currentMinutes}`;
};

// 오늘 날짜를 'O월 O일 (금)' 형식으로 반환
export const getTodayFormatted = (dateObj = new Date()) => {
    const month = dateObj.getMonth() + 1; // 0부터 시작하므로 +1
    const day = dateObj.getDate();
    const dayOfWeek = dateObj.toLocaleDateString('ko-KR', { weekday: 'short' });
    
    return `${month}월 ${day}일 (${dayOfWeek})`;
};
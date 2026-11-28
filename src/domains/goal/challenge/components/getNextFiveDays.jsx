import { useState, useEffect } from 'react';

export default function getNextFiveDays() {
    const result = [];
    const today = new Date();

    for (let i = 0; i <= 10; i++) {
        const next = new Date(today);
        next.setDate(today.getDate() + i);

        // yyyy-mm-dd 형식으로 포맷팅
        const formatted = next.toLocaleDateString('ko-KR', {
            month: 'long',
            day: 'numeric',
            // weekday: 'short',
        }); // "8월 1일 (목)" 형태
        result.push({ date: next, label: formatted });
    }
    return result;
}
import { useState, useEffect } from 'react';

/**
 * 텍스트를 타이핑하는 것처럼 보여주는 커스텀 훅
 * @param {string} text - 표시할 전체 텍스트
 * @param {number} speed - 타이핑 속도 (ms)
 * @returns {string} 현재까지 타이핑된 텍스트
 */
const useTypingEffect = (text = '', speed = 30) => {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    if (text) {
      let i = 0;
      const typingInterval = setInterval(() => {
        if (i < text.length) {
          setDisplayText(text.substring(0, i + 1));
          i++;
        } else {
          clearInterval(typingInterval);
        }
      }, speed);

      return () => clearInterval(typingInterval);
    }
  }, [text, speed]);

  return displayText;
};

export default useTypingEffect;


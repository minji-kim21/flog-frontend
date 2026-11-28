import React from 'react';
import PropTypes from 'prop-types';
import useTypingEffect from '../../hook/useTypingEffect';
import aiFlogImg from '../../../../assets/aiFlog5.png';

const MessageItem = ({ message, isLastMessage }) => {
  const { text, sender } = message;
  const isAi = sender === 'ai';

  // AI가 보낸 마지막 메시지에만 타이핑 효과를 적용합니다.
  const displayText = isAi && isLastMessage ? useTypingEffect(text) : text;

  return (
    <div className={`message-container ${isAi ? 'ai-container' : 'user-container'}`}>
      {isAi && (
        <div className="ai-avatar">
          <img src={aiFlogImg} style={{ width: '2em', height: '2em' }} alt="AI Flog" />
        </div>
      )}
      <div className={`message-bubble ${isAi ? 'ai-message' : 'user-message'}`}>
        {displayText}
      </div>
    </div>
  );
};

MessageItem.propTypes = {
  message: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    text: PropTypes.string.isRequired,
    sender: PropTypes.oneOf(['ai', 'user']).isRequired,
  }).isRequired,
  isLastMessage: PropTypes.bool.isRequired,
};

export default MessageItem;

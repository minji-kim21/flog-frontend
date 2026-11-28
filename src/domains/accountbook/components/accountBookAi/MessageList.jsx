import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import MessageItem from './MessageItem';
import aiFlogImg from '../../../../assets/aiFlog5.png';

const MessageList = ({ messages, isLoading }) => {
  const listRef = useRef(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const el = listRef.current;
      if (!el) return;
      el.scrollTop = el.scrollHeight;
    });
    return () => cancelAnimationFrame(id);
  }, [messages, isLoading]);

  return (
    <div className="message-list" ref={listRef}>
      {messages.map((msg, index) => (
        <MessageItem
          key={msg.id}
          message={msg}
          isLastMessage={index === messages.length - 1}
        />
      ))}
      {isLoading && (
        <div className="message-container ai-container">
          <div className="ai-avatar">
            <img src={aiFlogImg} style={{ width: '2em', height: '2em' }} alt="AI Flog" />
          </div>
          <div className="message-bubble ai-message">
            <span className="loading-dots">Flog이 생각 중이에요</span>
          </div>
        </div>
      )}
    </div>
  );
};

MessageList.propTypes = {
  messages: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    })
  ).isRequired,
  isLoading: PropTypes.bool.isRequired,
};

export default MessageList;

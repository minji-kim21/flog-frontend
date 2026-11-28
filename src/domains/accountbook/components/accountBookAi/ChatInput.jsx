import React from 'react';
import PropTypes from 'prop-types';
import SvgSend from '../../../../commons/icons/Send';

const ChatInput = ({ input, setInput, isLoading, onSendMessage }) => {
  return (
    <form className="chat-input-form" onSubmit={onSendMessage}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="메시지를 입력하세요..."
        disabled={isLoading}
      />
      <button type="submit" disabled={isLoading || !input.trim()} aria-label="전송">
        <SvgSend width="1.5em" height="1.5em" color="white" />
      </button>
    </form>
  );
};

ChatInput.propTypes = {
  input: PropTypes.string.isRequired,
  setInput: PropTypes.func.isRequired,
  isLoading: PropTypes.bool.isRequired,
  onSendMessage: PropTypes.func.isRequired,
};

export default ChatInput;
import React, { useState, useEffect } from 'react';
import { askChatbot } from '../components/api/accountbook';
import { message as antdMessage } from 'antd';
import BottomNavigation from "../../../commons/components/BottomNavigation";
import TopNavigation from "../../../commons/components/TopNavigation";
import MessageList from '../components/accountBookAi/MessageList';
import ChatInput from '../components/accountBookAi/ChatInput';
import '../components/accountBookAi/css/AccountBookAi.css';
import AiTab from '../components/accountBookAi/AiTab';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logoutAction } from '../../../redux/authSlice';
import SessionTimeoutModal from '../../exercise/components/commons/SessionTimeoutModal';

const AccountBookAi = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleModalClose = () => {
    dispatch(logoutAction());
    navigate('/');
  };

  const checkAuthToken = () => {
    const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
    if (!token) {
      setIsModalOpen(true);
      return false;
    }
    return true;
  };

  useEffect(() => {
    if (!checkAuthToken()) {
      return;
    }
    setMessages([
      {
        id: 1,
        text:
          "안녕하세요! 챗봇 ‘Flog Ai’에요.\n\n" +
          "[가능한 작업]\n" +
          "• 월별 수입/지출 및 요약\n" +
          "  예) 25년 7월 총 수입 알려줘,\n" +
          "\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0이번 달 식비 요약해줘\n\n" +
          "• 메모 및 날짜별 내역 조회\n" +
          "  예) 25년 8월 '병원' 메모 있어?\n\n" +
          "• 카테고리별 내역\n" +
          "  예) 이번 달 식비 내역 보여줘\n\n" +
          "• 거래 추가\n" +
          "  예) 어제 용돈 20만원 들어왔어\n\n" +
          "무엇을 도와드릴까요?",
        sender: 'ai',
      }
    ]);
  }, []);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: 'user',
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      // 실제 백엔드 API를 호출합니다.
      const response = await askChatbot(currentInput);

      // 응답이 유효한지 확인
      if (!response) {
        throw new Error("AI 챗봇 응답이 비어있습니다.");
      }

      // 백엔드 응답에서 AI 메시지 텍스트를 추출합니다.
      const aiResponseText = response.response;

      if (!aiResponseText) {
        throw new Error("AI 응답 형식이 올바르지 않습니다.");
      }

      const aiResponse = {
        id: Date.now() + 1, // ID는 고유해야 합니다.
        text: aiResponseText,
        sender: 'ai',
      };
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error("AI 채팅 오류:", error);
      if (error.message.includes('인증')) {
        setIsModalOpen(true);
      } else {
        const errorMessage = {
          id: Date.now() + 1,
          text: "죄송합니다, 답변을 생성하는 중 오류가 발생했어요. 잠시 후 다시 시도해주세요.",
          sender: 'ai',
        };
        setMessages(prev => [...prev, errorMessage]);
        antdMessage.error('AI 응답을 가져오는데 실패했습니다.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="ai-page-wrapper container">
        <TopNavigation title="AI 소비 분석" />
        <AiTab/>
        <div className="chat-page-container d-flex flex-column flex-grow-1">
          <MessageList messages={messages} isLoading={isLoading} />
          <ChatInput
            input={input}
            setInput={setInput}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
          />
        </div>
        <BottomNavigation />
      </div>
      <SessionTimeoutModal isOpen={isModalOpen} onClose={handleModalClose} />
    </>
  );
};

export default AccountBookAi;

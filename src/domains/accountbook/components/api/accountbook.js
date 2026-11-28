import apiClient from '../../../../commons/config/apiClient';

// 영수증 OCR 처리
export const extractReceiptInfo = async (imageFile) => {
  try {
    const formData = new FormData();
    formData.append('image', imageFile);
    
    const response = await apiClient.post('/accountbook/transactions/receipt-ocr', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('영수증 OCR 처리 실패:', error);
    throw error;
  }
};

// 챗봇에게 질문하기
export const askChatbot = async (message) => {
  try {
    const response = await apiClient.post('/chatbot/ask', { message }, { timeout: 60000 }); // Set timeout to 60 seconds
    return response;
  } catch (error) {
    console.error('챗봇 질문 실패:', error);
    throw error;
  }
};
import React, { useState } from 'react';
import { extractReceiptInfo } from '../api/accountbook';

const ReceiptUpload = ({ onReceiptExtracted }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // 이미지 파일 검증
    if (!file.type.startsWith('image/')) {
      setError('이미지 파일만 업로드 가능합니다.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await extractReceiptInfo(file);
      
      if (response.receiptInfo) {
        // 추출된 정보를 부모 컴포넌트로 전달
        onReceiptExtracted(response.receiptInfo);
      } else {
        setError('영수증 정보를 추출할 수 없습니다.');
      }
    } catch (error) {
      console.error('영수증 처리 실패:', error);
      setError(error.response?.data?.error || '영수증 처리 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="receipt-upload">
      <div className="mb-3">
        <label htmlFor="receiptFile" className="form-label">
          📷 영수증 업로드
        </label>
        <input
          type="file"
          className="form-control"
          id="receiptFile"
          accept="image/*"
          onChange={handleFileUpload}
          disabled={loading}
        />
      </div>
      
      {loading && (
        <div className="alert alert-info">
          <div className="spinner-border spinner-border-sm me-2" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          영수증을 분석하고 있습니다...
        </div>
      )}
      
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}
    </div>
  );
};

export default ReceiptUpload;
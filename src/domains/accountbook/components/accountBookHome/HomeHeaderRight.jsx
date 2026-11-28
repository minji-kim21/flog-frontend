import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import PropTypes from 'prop-types';
import { Modal, message } from "antd";
import axios from "axios";
import dayjs from "dayjs";
import baseURL from "../../../../commons/util/apiBaseURL";
import SvgChart1 from "../../../../commons/icons/Chart1";
import SvgPlus from "../../../../commons/icons/Plus";
import SvgDotdotdot from "../../../../commons/icons/Dotdotdot1";
import SvgSearch1 from "../../../../commons/icons/Search1";
import SvgWrite from "../../../../commons/icons/Write";
import SvgAssetEdit from "../../../../commons/icons/AssetEdit";
import SvgPageScan from "../../../../commons/icons/PageScan";
import "./css/HomeHeaderRight.css";
import SvgFolder from "../../../../commons/icons/Folder";
import aiFlogImg from '../../../../assets/aiFlog5.png';

const HomeHeaderRight = ({ selectedDate }) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const fileInputRef = useRef(null);

  const handleScanReceipt = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    console.log('OCR 요청 시작:', file.name, file.size); // 디버그 로그

    const formData = new FormData();
    formData.append('file', file);

    message.loading({ content: '영수증을 분석하고 있어요...', key: 'ocr' });

    try {
      // Authorization 헤더 제거해서 테스트
      const response = await axios.post(`${baseURL}/api/accountbook/transactions/receipt-ocr`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      console.log('OCR 응답:', response.data); // 디버그 로그
      
      const { date, totalAmount, storeName, items } = response.data;
      message.success({ content: '영수증 스캔 완료!', key: 'ocr', duration: 2 });
      navigate('/accountbook/insert', { state: { date, totalAmount, storeName, items } });
      
    } catch (error) {
      console.error("영수증 스캔 오류:", error);
      console.error("오류 응답:", error.response?.data); // 상세 오류 확인
      console.error("오류 상태:", error.response?.status); // HTTP 상태 코드

      const errorMessage = error.response?.data?.details?.includes("insufficient_quota")
        ? '할당량이 부족하여 영수증을 스캔할 수 없습니다. 관리자에게 문의하거나 나중에 다시 시도해주세요.'
        : '오류가 발생했어요. 다시 시도해주세요.';
      
      message.error({ content: errorMessage, key: 'ocr', duration: 2 });
    }
  };

  const handleDirectInputClick = () => {
    setIsModalOpen(false);
    navigate('/accountbook/insert', {
      state: { selectedDate: dayjs(selectedDate).format("YYYY-MM-DD") }
    });
  };

  const handleScanClick = () => {
    setIsModalOpen(false);
    fileInputRef.current.click();
  };

  const handleBudgetSettingClick = () => {
    setIsSettingsModalOpen(false);
    navigate('/accountbook/setting');
  };

    const handleAiAnalysisClick = () => {
    setIsSettingsModalOpen(false);
    navigate('/accountbook/ai');
  };

    const handleCategoryClick = () => {
    setIsSettingsModalOpen(false);
    navigate('/accountbook/category');
  };

  return (
    <div className="col-6 mt-2">
      <div className="d-flex align-items-center justify-content-end gap-3 mt-2 mb-2 me-2">

        <div className="col-auto">
          <Link to="/accountbook/search">
            <SvgSearch1 width="1.0em" height="1.0em" color="rgb(105, 105, 105)"/>
          </Link>
        </div>
        
        <div className="col-auto">
          <Link to="/accountbook/chart">
            <SvgChart1 width="1.0em" height="1.0em" color="rgb(105, 105, 105)" />
          </Link>
        </div>
        
        {/* 플러스 버튼 클릭 시 모달 열기 */}
        <div className="col-auto">
          <button
            onClick={() => setIsModalOpen(true)}
            style={{ background: 'none', border: 'none', padding: 0, lineHeight: 1, verticalAlign: 'middle' }}
            aria-label="가계부 내역 추가"
          >
            <SvgPlus width="1.0em" height="1.0em" color="rgb(105, 105, 105)" />
          </button>
        </div>
        
        <div className="col-auto">
          <button
            onClick={() => setIsSettingsModalOpen(true)}
            style={{ background: 'none', border: 'none', padding: 0, lineHeight: 1, verticalAlign: 'middle' }}
            aria-label="더보기"
          >
            <SvgDotdotdot width="1.0em" height="1.0em" color="rgb(105, 105, 105)"/>
          </button>
        </div>

      </div>

      {/* 등록 방식 선택 모달 */}
      <Modal
        title="등록 방식"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        centered
        width={375}
        zIndex={2000}

      >
        <div className="d-flex justify-content-around p-3">
          <div className="text-center insert-modal-option" onClick={handleDirectInputClick}>
            <SvgWrite width="3em" height="3em" color="rgb(105, 105, 105)" />
            <p style={{whiteSpace: 'nowrap', display: 'inline-block', overflow: 'hidden', textOverflow: 'ellipsis', color: 'rgb(105, 105, 105)' }}>직접 입력</p>
          </div>
          <div className="text-center insert-modal-option" onClick={handleScanClick}>
            <SvgPageScan width="3em" height="3em" color="rgb(105, 105, 105)" />
             <p style={{whiteSpace: 'nowrap', display: 'inline-block', overflow: 'hidden', textOverflow: 'ellipsis', color: 'rgb(105, 105, 105)' }}>영수증 스캔</p>
          </div>
        </div>
      </Modal>

      {/* 더보기 선택 모달 */}
      <Modal
        title="가계부 설정"
        open={isSettingsModalOpen}
        onCancel={() => setIsSettingsModalOpen(false)}
        footer={null}
        centered
        width={375}
        zIndex={2000}
      
        
      >
        <div className="d-flex justify-content-around p-3">
          <div className="text-center insert-modal-option" onClick={handleBudgetSettingClick}>
            <SvgAssetEdit width="3em" height="3em" color="rgb(105, 105, 105)" />
            <p style={{whiteSpace: 'nowrap', display: 'inline-block', overflow: 'hidden', textOverflow: 'ellipsis', color: 'rgb(105, 105, 105)' }}>목표 저축</p>
          </div>
          <div className="text-center insert-modal-option" onClick={handleCategoryClick}>
            <SvgFolder width="3em" height="3em" />
            <p style={{whiteSpace: 'nowrap', display: 'inline-block', overflow: 'hidden', textOverflow: 'ellipsis', color: 'rgb(105, 105, 105)' }}>카테고리 <br/>수정</p>
          </div>
            <div className="text-center insert-modal-option" onClick={handleAiAnalysisClick}>
            <img src={aiFlogImg} style={{ width: '3em', height: '3em' }} alt="AI 분석" />
             <p style={{whiteSpace: 'nowrap', display: 'inline-block', overflow: 'hidden', textOverflow: 'ellipsis', color: 'rgb(105, 105, 105)' }}>AI 분석</p>
          </div>
        </div>
      </Modal>

      {/* 영수증 스캔을 위한 숨겨진 파일 입력 */}
      <input
        type="file" ref={fileInputRef} onChange={handleScanReceipt} accept="image/*" style={{ display: 'none' }}
      />
    </div>
  );
};

HomeHeaderRight.propTypes = {
  selectedDate: PropTypes.instanceOf(Date).isRequired,
};

export default HomeHeaderRight;
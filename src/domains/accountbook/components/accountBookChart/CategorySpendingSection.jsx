import React, { useState, useRef, useEffect } from "react";
import { Modal } from 'react-bootstrap';
import SvgFolder from "../../../../commons/icons/Folder";
import CategorySpendingChart from "./CategorySpendingChart";
import CategorySpendingList from "./CategorySpendingList";
import SvgDown from "../../../../commons/icons/Down";
import SvgOpen from "../../../../commons/icons/Open";
import easterEggVideo from '../../../../assets/medalFlog.mp4';

const CategorySpendingSection = ({ incomeData = [], expenseData = [] }) => {
  const [viewType, setViewType] = useState('expense');
  const [showAll, setShowAll] = useState(false);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [topData, setTopData] = useState([]);
  const clickCount = useRef(0);
  const clickTimer = useRef(null);

  const isIncome = viewType === 'income';
  const data = isIncome ? incomeData : expenseData;
  const title = `카테고리별 ${isIncome ? '입금' : '지출'}`;
  const hasMoreData = data.length > 4;
  const visibleData = showAll ? data : data.slice(0, 4);
  const totalAmount = data.reduce((sum, item) => sum + item.amount, 0);

  const handleTitleClick = () => {
    clickCount.current += 1;
    if (clickTimer.current) clearTimeout(clickTimer.current);
    clickTimer.current = setTimeout(() => { clickCount.current = 0; }, 1500);

    if (clickCount.current === 1) {
      const dataToUse = isIncome ? incomeData : expenseData;
      if (dataToUse.length === 0) {
        clickCount.current = 0;
        clearTimeout(clickTimer.current);
        return;
      }
      const sortedData = [...dataToUse].sort((a, b) => b.amount - a.amount).slice(0, 3);
      setTopData(sortedData);
      setShowEasterEgg(true);
      clickCount.current = 0;
      clearTimeout(clickTimer.current);
    }
  };

  const handleCloseEasterEgg = () => setShowEasterEgg(false);

  const EasterEggModal = () => {
    const [visibleRanks, setVisibleRanks] = useState([]);

    useEffect(() => {
      if (showEasterEgg) {
        setVisibleRanks([]);
        const timers = [
          setTimeout(() => setVisibleRanks(prev => [...prev, 3]), 500),
          setTimeout(() => setVisibleRanks(prev => [...prev, 2]), 1700),
          setTimeout(() => setVisibleRanks(prev => [...prev, 1]), 2800),
        ];
        return () => timers.forEach(clearTimeout);
      }
    }, [showEasterEgg]);

    const getPodiumItem = (item, rank) => {
      if (!item) return null;
      const isVisible = visibleRanks.includes(rank);

      return (
        <div style={{
          textAlign: 'center',
          color: 'white',
          textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.7s ease-out, transform 0.7s ease-out',
          marginTop: rank === 1 ? '0' : '40px',
          height: '60px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          flexShrink: 0
        }}>
          <h5 style={{ fontWeight: 'bold', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>{item.category} {item.amount.toLocaleString('ko-KR')}원</h5>
        </div>
      );
    }

    return (
      <Modal show={showEasterEgg} onHide={handleCloseEasterEgg} centered>
        <Modal.Body style={{ padding: 0, backgroundColor: 'black', position: 'relative', overflow: 'hidden', borderRadius: '15px' }}>
          <video src={easterEggVideo} width="100%" autoPlay muted playsInline style={{ display: 'block' }} />
          <div style={{
            position: 'absolute', top: '3%', left: '50%', transform: 'translateX(-50%)',
            width: '90%', display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
            gap: '5%'
          }}>
            {getPodiumItem(topData[1], 2)} 
            {getPodiumItem(topData[0], 1)} 
            {getPodiumItem(topData[2], 3)} 
          </div>
        </Modal.Body>
      </Modal>
    );
  }

  return (
    <div className="px-3 py-2 border-bottom">
      <div className="d-flex align-items-center justify-content-between mb-2">
        <div className="d-flex align-items-center gap-2 fw-bold" onClick={handleTitleClick} style={{ cursor: 'pointer', userSelect: 'none' }}>
          <span role="img" aria-label="folder">
            <SvgFolder width="1em" height="1em" color="rgb(105, 105, 105)" />
          </span>
          {title}
        </div>
        <div className="btn-group btn-group-sm" role="group" >
          <button type="button" className={`btn ${isIncome ? 'btn-primary' : 'btn-outline-secondary'}`} style={{ minWidth: '60px', padding: '0.25rem 0.5rem', fontSize: '0.875rem' }} onClick={() => {
            setViewType('income');
            setShowAll(false);
          }}>
            입금
          </button>
          <button type="button" className={`btn ${!isIncome ? 'btn-danger' : 'btn-outline-secondary'}`} style={{ minWidth: '60px', padding: '0.25rem 0.5rem', fontSize: '0.875rem' }} onClick={() => {
            setViewType('expense');
            setShowAll(false);
          }}>
            지출
          </button>
        </div>
      </div>

      {data && data.length > 0 ? (
        <>
          <CategorySpendingChart data={data} type={viewType} />
          <div className="mt-3 pt-3 border-top">
            <CategorySpendingList data={visibleData} type={viewType} totalAmount={totalAmount} />
          </div>
          {hasMoreData && (
            <div className="text-center mt-3">
              <button
                className="border-0 bg-transparent"
                onClick={() => setShowAll(!showAll)}
                aria-label={showAll ? "카테고리 목록 접기" : "카테고리 목록 더보기"}
              >
                {showAll ? <SvgOpen color="rgb(105, 105, 105)" /> : <SvgDown color="rgb(105, 105, 105)" />}
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center text-secondary py-5">{isIncome ? '입금' : '지출'} 내역이 없습니다.</div>
      )}
      <EasterEggModal />
    </div>
  );
};

export default CategorySpendingSection;

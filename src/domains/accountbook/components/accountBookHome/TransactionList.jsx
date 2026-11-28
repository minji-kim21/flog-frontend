import React from 'react';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import TransactionItem from './TransactionItem.jsx';
import SvgWrite from '../../../../commons/icons/Write.jsx';

const TransactionList = ({ transactions = [], selectedDate }) => {
  // 전달받은 거래 내역을 기반으로 일일 요약을 계산합니다.
  const dailySummary = transactions.reduce((acc, tx) => {
    if (tx.type === 'income') {
      acc.income += tx.amount;
    } else {
      acc.expense += tx.amount;
    }
    return acc;
  }, { income: 0, expense: 0 });

  return (
    <div style={{ padding: '0.1rem' }}>
      <hr style={{margin : '0.1rem 0' }}></hr>

      {transactions.length > 0 && (
        <ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
          {/* tx 객체의 모든 속성을 TransactionItem에 전달합니다. */}
          {transactions.map(tx => (
            <TransactionItem key={tx.id} {...tx} />
          ))}
        </ul>
      )}
      {/* 등록 버튼은 항상 목록 하단에 표시 */}
      <div style={{ display: 'flex', justifyContent: 'center', margin: '1.5rem 0' }}>
        <Link
          state={{ selectedDate: dayjs(selectedDate).format("YYYY-MM-DD") }}
          to="/accountbook/insert"
          style={{
            padding: '0.4rem 1.5rem',
            backgroundColor: '#000',
            color: '#fff',
            border: 'none',
            borderRadius: '24px',
            fontWeight: 'bold',
            fontSize: '0.9rem',
            cursor: 'pointer',
            textDecoration: 'none'
          }}
        >
          가계부 등록 <SvgWrite width="1em" height="1em" strokeWidth='1.5' color="#fff" />
        </Link>
      </div>
    </div>
  );
};

export default TransactionList;
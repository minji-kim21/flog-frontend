import React from 'react';
import dayjs from 'dayjs';
import AccountCalendar from '../accountBookHome/AccountCalendar.jsx';
import TransactionList from '../accountBookHome/TransactionList.jsx';

const AccountBookPage = ({ currentMonth, selectedDate, onDateSelect, onActiveStartDateChange, data }) => {
  // TransactionList에 전달하기 위해 'YYYY-MM-DD' 형식으로 변환합니다.
  const selectedDateString = dayjs(selectedDate).format("YYYY-MM-DD");

  // 월별 데이터(data)에서 선택된 날짜(selectedDateString)에 해당하는 거래 내역을 찾습니다.
  const dayData = data.find((d) => d.date === selectedDateString);
  const transactionsForSelectedDay = dayData ? dayData.transactions : [];
  return (
    <div>
      <AccountCalendar
        currentMonth={currentMonth}
        selectedDate={selectedDate} // 부모로부터 받은 상태를 그대로 전달
        onDateSelect={onDateSelect} // 부모로부터 받은 핸들러를 그대로 전달
        onActiveStartDateChange={onActiveStartDateChange}
        data={data}
      />
      <TransactionList transactions={transactionsForSelectedDay} selectedDate={selectedDate} />
    </div>
  );
};

export default AccountBookPage;
import React, { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { BiBarChartAlt2 } from 'react-icons/bi';
import SvgChart1 from '../../../../commons/icons/Chart1';

const MonthlyTrendChart = ({ data = [] }) => {
  console.log("MonthlyTrendChart - Received data:", data);
  
  const [chartType, setChartType] = useState('expense'); // 'income' 또는 'expense'

  const getOption = () => {
    const isIncome = chartType === 'income';
    const color = isIncome ? '#2196F3' : '#FF7043'; // 입금: 파란색, 지출: 주황색

    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (params) => {
          const item = params[0];
          const monthName = item.name;
          const value = item.value;
          return `${monthName}<br/>${chartType === 'income' ? '입금' : '지출'}: ${value.toLocaleString('ko-KR')}원`;
        },
      },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: data.map(item => item.month),
        axisTick: { alignWithLabel: true },
        axisLabel: {
          formatter: (value) => {
            const [year, month] = value.split('-');
            return `${parseInt(month)}월`;
          },
        },
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          show: false
        },
      },
      series: [
        {
          type: 'bar',
          barWidth: '60%',
          data: data.map(item => item[chartType]),
          itemStyle: {
            color: color,
            borderRadius: [5, 5, 0, 0],
          },
          animationEasing: 'elasticOut',
          animationDelayUpdate: (idx) => idx * 5,
        },
      ],
    };
  };

  return (
    <div className="px-3 py-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-2 fw-bold">
          <SvgChart1 width="1em" height="1em" color="rgb(105, 105, 105)" />
          월별 추이
        </div>
        <div className="btn-group btn-group-sm" role="group">
          <button type="button" className={`btn ${chartType === 'income' ? 'btn-primary' : 'btn-outline-secondary'}`} style={{ minWidth: '60px', padding: '0.25rem 0.5rem', fontSize: '0.875rem' }} onClick={() => setChartType('income')}>
            입금
          </button>
          <button type="button" className={`btn ${chartType === 'expense' ? 'btn-danger' : 'btn-outline-secondary'}`} style={{ minWidth: '60px', padding: '0.25rem 0.5rem', fontSize: '0.875rem' }} onClick={() => setChartType('expense')}>
            지출
          </button>
        </div>
      </div>
      {data && data.length > 0 ? (
        <ReactECharts
          option={getOption()}
          style={{ height: '250px', width: '100%' }}
          notMerge={true} // 옵션이 바뀔 때마다 새로 그리도록 설정
        />
      ) : (
        <div className="text-center text-secondary py-5">월별 데이터가 없습니다.</div>
      )}
    </div>
  );
};

export default MonthlyTrendChart;
import React from 'react';
import ReactECharts from 'echarts-for-react';

const BudgetProgressBar = ({ rate = 0 }) => {
  const getBarColor = (value) => {
    if (value >= 100) return '#036ac4'; // 초과 달성 (파란색)
    if (value >= 50) return '#52c41a'; // 양호 (녹색)
    if (value >= 0) return '#ffa940'; // 보통 (주황색)
    return '#c51818'; // 미달 (빨간색)
  };

  const option = {
    grid: {
      left: '5%',
      right: '5%',
      top: '25%',
      bottom: '25%',
    },
    xAxis: {
      type: 'value',
      min: rate < 0 ? Math.min(-100, Math.floor(rate / 50) * 50) : 0,
      max: rate > 100 ? Math.max(150, Math.ceil(rate / 50) * 50) : 100,
      splitLine: { show: false },
      axisLabel: { show: false },
      axisTick: { show: false },
      axisLine: { show: false },
    },
    yAxis: {
      type: 'category',
      data: [''],
      axisLine: { show: false },
      axisTick: { show: false },
    },
    series: [
      {
        name: '달성률',
        type: 'bar',
        data: [rate],
        barWidth: 20,
        itemStyle: {
          color: getBarColor(rate),
          borderRadius: 10,
        },
        label: {
          show: true,
          position: 'right',
          formatter: (params) => {
            if (params.value > 0) return `+${params.value}%`;
            return `${params.value}%`;
          },
          color: '#333',
          fontWeight: 'bold',
          fontSize: 16,
        },
        // 배경색을 위한 바
        backgroundStyle: {
          color: 'rgba(180, 180, 180, 0.2)',
          borderRadius: 10,
        },
        showBackground: true,
      },
    ],
    tooltip: {
      trigger: 'item',
      formatter: '달성률: {c}%',
    },
  };

  return <ReactECharts option={option} style={{ height: '100px' }} />;
};

export default BudgetProgressBar;
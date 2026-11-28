import React from 'react';
import ReactECharts from 'echarts-for-react';

const BudgetGaugeChart = ({ rate = 0 }) => {
  // 달성률에 따라 게이지의 최대/최소값과 색상을 동적으로 조절
  const getChartConfig = (value) => {
    let min = 0, max = 100;
    let detailColor = '#6c757d'; // 텍스트 색상
    let axisColors = [ // 축 색상
      [0.5, '#ffa940'], // 0~50% 구간은 주황색
      [1, '#52c41a']    // 50~100% 구간은 녹색
    ];

    if (value >= 100) {
      max = Math.max(150, Math.ceil(value / 50) * 50); // 100%를 넘으면 차트 최대값을 동적으로 확장
      detailColor = '#036ac4'; // 초과 달성 (파란색)
      axisColors = [
        [100 / max, '#52c41a'], // 100% 지점까지는 녹색
        [1, '#036ac4']          // 그 이상은 파란색
      ];
    } else if (value >= 50) {
      detailColor = '#52c41a'; // 양호 (녹색)
    } else if (value >= 0) {
      detailColor = '#ffa940'; // 보통 (주황색)
    } else { // value < 0
      min = Math.min(0, Math.floor(value / 50) * 50); // 50 단위로 내림
      max = 0;
      detailColor = '#c51818'; // 미달 (빨간색)
      axisColors = [[1, '#c51818']]; // 전체 구간을 빨간색으로
    }

    return { min, max, detailColor, axisColors };
  };

  const { min, max, detailColor, axisColors } = getChartConfig(rate);

  const option = {
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        min,
        max,
        splitNumber: 4,



        
        axisLine: {
          lineStyle: {
            width: 20,
            color: axisColors,
          },
        },
        progress: {
          show: true,
          width: 20,
          itemStyle: {
            color: 'auto', // 축 색상에 따라 자동으로 색상 변경
          },
        },
        pointer: {
          show: false,
        },
        axisTick: {
          show: false,
        },
        splitLine: {
          show: false,
        },
        axisLabel: {
          show: false,
        },
        detail: {
          valueAnimation: true,
          fontSize: 30,
          fontWeight: 'bold',
          color: detailColor,
          offsetCenter: [0, '-10%'],
          formatter: (value) => (value > 0 ? '+' : '') + value + '%',
        },
        data: [{ value: rate }],
      },
    ],
  };

  return <ReactECharts option={option} style={{ height: '180px' }} />;
};

export default BudgetGaugeChart;
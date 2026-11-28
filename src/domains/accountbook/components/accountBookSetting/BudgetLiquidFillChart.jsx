import React from 'react';
import ReactECharts from 'echarts-for-react';
import 'echarts-liquidfill'; // 라이브러리 import

const BudgetLiquidFillChart = ({ rate = 0, balance = 0 }) => {
  console.log('=== BudgetLiquidFillChart props ===');
  console.log('rate:', rate, 'balance:', balance);
  console.log('===================================');
  
  const isNegative = rate < 0;
  const isZero = rate === 0;

  // 음수 또는 0일 경우, 애니메이션을 보여주기 위해 아주 작은 값(0.01%)을 사용합니다.
  // 이렇게 하면 물이 바닥에 깔려 색상과 출렁임을 보여줄 수 있습니다.
  const displayRate = isNegative || isZero ? 0.0001 : rate / 100;

  const percentageText = `${rate > 0 ? '+' : ''}${rate}%`;
  const balanceText = `${balance.toLocaleString()}원`;

  const option = {
    series: [
      {
        type: 'liquidFill',
        data: [displayRate],
        waveAnimation: true, // 출렁임 활성화
        // 값이 매우 작을 때도 파동이 보이도록 진폭을 동적으로 조절
        amplitude: isNegative || isZero ? 15 : 13,
        // 애니메이션 주기 (milliseconds). 2000ms = 2초. 값이 작을수록 빠릅니다.
        period: 1200,
        radius: '95%',
        // 물 색상: 0-24% 빨간색, 25-49% 주황색, 50-79% 파란색, 80%+ 초록색
        color: [rate < 25 ? 'rgba(197, 24, 24, 1)' : rate < 50 ? '#D97706' : rate < 80 ? 'rgba(3, 106, 196, 1)' : '#10B981'],
        backgroundStyle: {
          color: '#ffffffff', // 배경색
        },
        outline: {
          borderDistance: 5,
          itemStyle: {
            borderColor: rate < 25 ? 'rgba(197, 24, 24, 1)' : rate < 50 ? '#D97706' : rate < 80 ? 'rgba(3, 106, 196, 1)' : '#10B981',
            borderWidth: 5,
          },
        },
        label: {
          // ECharts의 rich text를 사용하여 여러 줄의 텍스트에 다른 스타일 적용
          formatter: `{a|${percentageText}}\n{b|${balanceText}}`,
          rich: {
            a: {
              fontSize: 30,
              fontWeight: 'bold',
              color: isNegative ? '#c51818' : '#333',
              padding: [0, 0, 5, 0], // 퍼센티지와 잔액 사이의 간격
            },
            b: {
              fontSize: 16,
              color: '#000000ff', // 회색 (Bootstrap's text-secondary color)
            },
          },
        },
      },
    ],
    tooltip: {
      show: true,
      formatter: `달성률: ${rate}%`,
    },
  };

  return <ReactECharts option={option} style={{ height: '200px' }} />;
};

export default BudgetLiquidFillChart;

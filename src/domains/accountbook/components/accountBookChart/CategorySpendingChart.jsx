import ReactECharts from 'echarts-for-react';

const CategorySpendingChart = ({ data = [], type = 'expense' }) => {
  console.log("CategorySpendingChart - Received data:", data, "type:", type);
  
  // 데이터가 없거나 빈 배열인 경우 빈 차트 메시지 표시
  if (!data || data.length === 0) {
    return (
      <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ color: '#999' }}>데이터가 없습니다</span>
      </div>
    );
  }

  // 차트 중앙에 표시할 총 지출액 계산
  const totalAmount = data.reduce((sum, item) => sum + item.amount, 0);
  const title = type === 'income' ? '총 입금' : '총 지출';

  // 모든 카테고리를 개별적으로 표시하기 위해 데이터를 금액 기준으로 내림차순 정렬합니다.
  const processedData = [...data].sort((a, b) => b.amount - a.amount);

  const getOption = () => {
    return {
      tooltip: {
        trigger: 'item',
        formatter: (params) => {
          return `<b>${params.name}</b><br/>${params.percent}% (${params.value.toLocaleString('ko-KR')}원)`;
        }
      },
      // 차트 중앙에 텍스트를 표시하기 위한 graphic 요소
      graphic: {
        type: 'text',
        left: 'center',
        top: '60%', // 수직 위치 조정
        style: {
          text: `${title}\n${totalAmount.toLocaleString('ko-KR')}원`,
          textAlign: 'center',
          fill: '#6c757d', // Bootstrap secondary color
          fontSize: 14,
          lineHeight: 20
        }
      },
      series: [
        {
          name: type === 'income' ? '입금' : '지출',
          type: 'pie',
          radius: ['60%', '85%'], // 도넛 형태를 위한 내부/외부 반지름
          center: ['50%', '70%'], // 차트 위치 (아래쪽으로 내려서 반원 모양 맞춤)
          // 반원 차트 설정
          startAngle: 180,
          endAngle: 0,
          avoidLabelOverlap: false,
          label: {
            show: false, // 슬라이스 위 라벨 숨김
          },
          labelLine: {
            show: false, // 라벨 라인 숨김
          },
          data: processedData.map(item => ({
            value: item.amount,
            name: item.category || item.name, // category 또는 name 필드 지원
            itemStyle: {
              color: item.color,
              borderColor: '#fff', // 슬라이스 간 흰색 여백
              borderWidth: 2,
            },
          })),
          // 마우스 오버 시 강조 효과
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          }
        },
      ],
    };
  };

  const chartHeight = 200; // 고정 높이

  return (
    <ReactECharts
      option={getOption()}
      style={{ height: `${chartHeight}px`, width: '100%' }}
      notMerge={true}
      lazyUpdate={true}
    />
  );
};

export default CategorySpendingChart;

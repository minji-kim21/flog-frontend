// // ChallengeRefundBar.jsx
// ChallengeRefundBar.jsx - 올바른 스택형 차트
import '../css/ChallengeRefundBar.css';

const data = [
  { name: '0%', filled: 0, empty: 60, bonus: 0 },
  { name: '', filled: 12, empty: 48, bonus: 0 },
  { name: '', filled: 24, empty: 36, bonus: 0 },
  { name: '', filled: 36, empty: 24, bonus: 0 },
  { name: '', filled: 48, empty: 12, bonus: 0 },
  { name: '80%', filled: 60, empty: 0, bonus: 0 },
  { name: '100%', filled: 60, empty: 0, bonus: 6 }
];

export default function ChallengeRefundBar() {
  const maxHeight = 66; // 최대 높이 (60 + 6 보너스)
  const chartHeight = 120; // 차트 영역 높이

  return (
    <div className="challenge-chart-container">
      <div style={{ 
        height: 160, 
        position: 'relative',
        paddingTop: '20px'
      }}>
        {/* 차트 영역 */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'flex-end', 
          height: chartHeight, 
          justifyContent: 'space-around',
          padding: '0 20px',
          gap: '4px'
        }}>
          {data.map((item, index) => {
            const totalHeight = item.filled + item.empty + item.bonus;
            const barHeightPx = (totalHeight / maxHeight) * chartHeight;
            
            return (
              <div key={index} style={{ 
                display: 'flex', 
                flexDirection: 'column',
                alignItems: 'center',
                flex: 1
              }}>
                {/* 막대 차트 - 아래부터 쌓기 */}
                <div style={{
                  height: `${barHeightPx}px`,
                  width: '24px',
                  position: 'relative',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  backgroundColor: '#E5E7EB' // 기본 회색 배경
                }}>
                  {/* 채워진 부분 (맨 아래) */}
                  {item.filled > 0 && (
                    <div style={{
                      position: 'absolute',
                      bottom: '0',
                      left: '0',
                      right: '0',
                      height: `${(item.filled / totalHeight) * 100}%`,
                      backgroundColor: '#ff4757',
                      borderRadius: totalHeight === item.filled ? '4px' : '0 0 4px 4px'
                    }} />
                  )}
                  
                  {/* 보너스 부분 (맨 위) */}
                  {item.bonus > 0 && (
                    <div style={{
                      position: 'absolute',
                      top: '0',
                      left: '0',
                      right: '0',
                      height: `${(item.bonus / totalHeight) * 100}%`,
                      backgroundColor: '#ffc048',
                      borderRadius: '4px 4px 0 0'
                    }} />
                  )}
                </div>
                
                {/* 라벨 */}
                <div style={{
                  fontSize: '11px',
                  color: '#6B7280',
                  marginTop: '8px',
                  textAlign: 'center',
                  minHeight: '14px'
                }}>
                  {item.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="challenge-legend">
        <div className="challenge-legend-item">
          <div className="challenge-legend-color challenge-legend-gray"></div>
          <span>예치금</span>
        </div>
        <div className="challenge-legend-item">
          <div className="challenge-legend-color challenge-legend-red"></div>
          <span>성공률에 따른 예치금</span>
        </div>
        <div className="challenge-legend-item">
          <div className="challenge-legend-color challenge-legend-yellow"></div>
          <span>상금</span>
        </div>
      </div>
    </div>
  );
}
// import '../css/ChallengeRefundBar.css';
// import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';

// const data = [
//   { name: '0%', filled: 0, empty: 60, bonus: 0 },        // 전체 높이를 60으로 줄임
//   { name: '', filled: 12, empty: 48, bonus: 0 },         
//   { name: '', filled: 24, empty: 36, bonus: 0 },         
//   { name: '', filled: 36, empty: 24, bonus: 0 },         
//   { name: '', filled: 48, empty: 12, bonus: 0 },         
//   { name: '80%', filled: 60, empty: 0, bonus: 0 },       
//   { name: '100%', filled: 60, empty: 0, bonus: 6 }        // 보너스도 비례해서 줄임
// ];

// export default function ChallengeRefundBar() {
//   return (
    
//  <div className="challenge-chart-container">
//       <ResponsiveContainer width="100%" height={160}>
//         <BarChart 
//           data={data} 
//           margin={{ top: -20, right: 10, left: 10, bottom: 0 }}
//           barCategoryGap="26%"
//         >
//           <XAxis 
//             dataKey="name" 
//             axisLine={false}
//             tickLine={false}
//             tick={{ fontSize: 11, fill: '#6B7280' }}
//           />
//           <YAxis hide />
          
//           {/* 채워진 부분 (빨간색) */}
//           <Bar dataKey="filled" stackId="main">
//             {data.map((entry, index) => (
//               <Cell 
//                 key={`filled-${index}`} 
//                 fill={entry.filled > 0 ? "#ff4757" : "transparent"}
//                 radius={entry.empty === 0 && entry.bonus === 0 ? [4, 4, 4, 4] : [0, 0, 4, 4]}
//               />
//             ))}
//           </Bar>
          
//           {/* 빈 부분 (회색) */}
//           <Bar 
//             dataKey="empty" 
//             stackId="main"
//             radius={[4, 4, 0, 0]}
//             fill="#E5E7EB"
//           />
          
//           {/* 상금 부분 (노란색) */}
//           <Bar dataKey="bonus" stackId="main" radius={[4, 4, 0, 0]}>
//             {data.map((entry, index) => (
//               <Cell 
//                 key={`bonus-${index}`} 
//                 fill={entry.bonus > 0 ? "#ffc048" : "transparent"}
//               />
//             ))}
//           </Bar>
//         </BarChart>
//       </ResponsiveContainer>

//       <div className="challenge-legend">
//         <div className="challenge-legend-item">
//           <div className="challenge-legend-color challenge-legend-gray"></div>
//           <span>예치금</span>
//         </div>
//         <div className="challenge-legend-item">
//           <div className="challenge-legend-color challenge-legend-red"></div>
//           <span>성공률에 따른 예치금</span>
//         </div>
//         <div className="challenge-legend-item">
//           <div className="challenge-legend-color challenge-legend-yellow"></div>
//           <span>상금</span>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import "../../css/body/MuscleCharts.css"

const MuscleCharts = ({chartChange, data = []}) => {
    
    const [menu, setMenu] = useState(false);

    // Y축 도메인 계산
    const yAxisDomain = useMemo(() => {
        if (data.length === 0) return ['dataMin', 'dataMax'];
        
        const values = data.map(item => item.골격근량).filter(val => val != null);
        if (values.length === 0) return ['dataMin', 'dataMax'];
        
        const min = Math.min(...values);
        const max = Math.max(...values);
        const padding = (max - min) * 0.1; // 10% 여백
        
        return [
            Math.max(0, min - padding), // 0보다 작아지지 않도록
            max + padding
        ];
    }, [data]);

    const handleMenuClick = () => {
        setMenu(prev => !prev);
    }

    const handleMenuItemClick = (item) => {
        chartChange(item);
        setMenu(prev => !prev)
    }

    return (
        <div className="ex-muscleCharts-wrapper">
            <h3 className="ex-muscleCharts-weight-title" onClick={handleMenuClick}>
                골격근량 변화 추이
                <i className="fa-solid fa-caret-down"></i>
            </h3>
            {menu && (
                <ul className="ex-muscleCharts-menu">
                    <li onClick={() => handleMenuItemClick('weight')}>몸무게 변화 추이</li>
                    <li onClick={() => handleMenuItemClick('fat')}>체지방 변화 추이</li>
                    <li onClick={() => handleMenuItemClick('muscle')}>골격근량 변화 추이</li>
                </ul>
            )}
            {data.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart
                        data={data}
                        margin={{ top: 5, right: 30, left: -20, bottom: 5 }}
                    >
                        <XAxis
                            dataKey="날짜"
                            tick={{ className: 'ex-muscleCharts-tick' }}
                            tickFormatter={(tick) => {
                                const date = new Date(tick);
                                return date.getDate() === 1 ? `${date.getMonth() + 1}월` : '';
                            }}
                        />
                        <YAxis 
                            tick={{ className: 'ex-muscleCharts-tick' }}
                            domain={yAxisDomain}
                            tickFormatter={(value) => value.toFixed(1)}
                        />
                        <Tooltip
                            wrapperClassName="ex-muscleCharts-tooltip"
                            labelClassName="ex-muscleCharts-tooltip-label"
                            itemClassName="ex-muscleCharts-tooltip-item"
                            formatter={(value) => [value.toFixed(1), '골격근량']}
                        />
                        <Line
                            type="monotone"
                            dataKey="골격근량"
                            stroke="#d88484"
                            dot={false}
                            className="ex-muscleCharts-line"
                        />
                    </LineChart>
                </ResponsiveContainer>
            ) : (
                <div className="ex-muscleCharts-no-data">
                    등록된 데이터가 없습니다.
                </div>
            )}
        </div>
    );
};

export default MuscleCharts;
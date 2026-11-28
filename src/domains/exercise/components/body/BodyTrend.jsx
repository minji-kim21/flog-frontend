import React, { useState, useEffect } from 'react';
import WeightCharts from './WeightCharts';
import FatCharts from './FatCharts';
import MuscleCharts from './MuscleCharts';
import MyBodyInfo from "./MyBodyInfo.jsx";
import useInfoService from '../../service/infoService';

export default function BodyTrend() {

    const [chartState, setChartState] = useState('weight');
    const [bodyInfoList, setBodyInfoList] = useState([]);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    
    const infoService = useInfoService();

    // 신체정보 리스트 가져오기
    useEffect(() => {
        const getInfoList = async() => {
            try{
                // console.log("데이터 새로고침 시작, refreshTrigger:", refreshTrigger);
                const res = await infoService.getBodyInfoList();
                // console.log("BodyTrend에서 가져온 데이터:", res);
                if(res.result && res.result.length > 0){
                    const formattedData = res.result
                        .map(item => ({
                            날짜: item.recordDate,
                            몸무게: item.weight,
                            체지방: item.fat,
                            골격근량: item.muscle
                        }))
                        .sort((a, b) => new Date(a.날짜) - new Date(b.날짜)); // 날짜 순으로 정렬 (오래된 날짜 -> 최신 날짜)
                    
                    setBodyInfoList(formattedData);
                    // console.log("차트 데이터 업데이트 완료 (날짜순 정렬):", formattedData);
                } else {
                    setBodyInfoList([]);
                    // console.log("데이터가 없어서 빈 배열로 설정");
                }
            } catch(error){
                console.log("BodyTrend useEffect에러", error);
                setBodyInfoList([]);
            }
        }
        getInfoList();
    }, [refreshTrigger]); // refreshTrigger가 변경될 때마다 데이터 새로고침

    const handleChartChange = (name) => {
        setChartState(name);
    }

    // 데이터 새로고침 함수 (약간의 지연 추가)
    const refreshData = () => {
        console.log("refreshData 호출됨");
        // 서버 처리 시간을 고려한 약간의 지연
        setTimeout(() => {
            setRefreshTrigger(prev => {
                console.log("refreshTrigger 업데이트:", prev + 1);
                return prev + 1;
            });
        }, 100); // 100ms 지연
    }

    return (
        <>
            <div className="row">
                <div className="col mb-3">
                    <MyBodyInfo onDataUpdate={refreshData}/>
                </div>
            </div>
            <div className='row'>
                <div className='col'>
                    {chartState === 'weight' && <WeightCharts chartChange={handleChartChange} data={bodyInfoList}/>}
                    {chartState === 'fat' && <FatCharts chartChange={handleChartChange} data={bodyInfoList}/>}
                    {chartState === 'muscle' && <MuscleCharts chartChange={handleChartChange} data={bodyInfoList}/>}
                </div>
            </div>
        </>
    );
}
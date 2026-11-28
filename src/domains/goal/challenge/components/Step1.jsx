import { useEffect, useRef, useState } from "react";
import "../css/CreateChallenge.css";
import getNextFiveDays from "./getNextFiveDays";
import ExampleImages from "../../commons/components/ExampleImages";
import getChallengePeriodRange from "../service/GetChallengePeriodRange";

const challengePeriods = [
    { label: '3일 동안', dayCount: 3 },
    { label: '5일 동안', dayCount: 5 },
    { label: '1주 동안', dayCount: 7 },
    { label: '10일 동안', dayCount: 10 },
    { label: '2주 동안', dayCount: 14 },
];

export default function Step1({ data, setData }) {
    // 로컬 상태 대신 data에서 관리하도록 수정
    const selectedPeriod = data.selectedPeriod || challengePeriods[0];
    const selectedDate = data.selectedDate || null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    };

    const maxTitleLength = 30;
    const maxContentLength = 500;
    const [availableDates, setAvailableDates] = useState([]);

    useEffect(() => {
        setAvailableDates(getNextFiveDays());
    }, []);

    // 기간 선택 핸들러
    const handlePeriodSelect = (period) => {
        setData(prev => ({
            ...prev,
            selectedPeriod: period
        }));
    };

    // 날짜 선택 핸들러
    const handleDateSelect = (dateString) => {
        // dateString을 Date 객체로 변환
        const date = new Date(dateString);

        // YYYY-MM-DD 형식으로 변환
        const formatToYMD = (date) => {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        };

        const formattedDate = formatToYMD(date);
        setData(prev => ({
            ...prev,
            selectedDate: formattedDate
        }));
    };
    const isDateSelected = (itemDate) => {
        if (!selectedDate) return false;

        // itemDate를 YYYY-MM-DD 형식으로 변환해서 비교
        const formatToYMD = (date) => {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        };

        return selectedDate === formatToYMD(itemDate);
    };

    useEffect(() => {
        if (selectedDate && selectedPeriod) {
            const start = new Date(selectedDate);
            // 로컬 타임존을 고려한 날짜 포맷팅
            const formatToYMD = (date) => {
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const day = String(date.getDate()).padStart(2, '0');
                return `${year}-${month}-${day}`;
            };

            const end = new Date(start);
            end.setDate(start.getDate() + selectedPeriod.dayCount - 1);

            setData(prev => ({
                ...prev,
                startDate: formatToYMD(start),
                endDate: formatToYMD(end),
            }));
        }
    }, [selectedDate, selectedPeriod, setData]);

    // ExampleImages에서 선택된 이미지들을 받는 핸들러
    const handleExampleImagesSelect = (successImg, failImg) => {
        setData(prev => ({
            ...prev,
            successImg: successImg, // 성공 이미지 파일
            failImg: failImg        // 실패 이미지 파일
        }));
    };


    return (
        <>

            <div style={{ fontSize: "18px", marginTop: "12px" }}>챌린지를 만들어주세요!</div>
            {/* <div>"참여자들이 한눈에 이해할 수 있게 챌린지의 이름과 소개를 작성해주세요"</div>
            <div>"간결하고 매력적인 설명이 참여를 이끌어요!"</div> */}
            <div className="row mt-4">
                <div className="col">
                    <div className="row">
                        <div className="col">
                            챌린지 제목<span className="required">*</span>
                        </div>
                    </div>
                    <div className="row mt-2">
                        <div className="col">
                            <input className="form-create-input" type="text" name="title" value={data.title} onChange={handleChange} placeholder="예) 하루 한 번 하늘보기" />
                        </div>
                    </div>
                    <div className="row">
                        <div className="col text-end" style={{ fontSize: "12px", color: "#888" }}>
                            <span className="char-count">{data.title.length}/{maxTitleLength}</span>
                        </div>
                    </div>
                </div>

            </div>
            <div className="create-form-section mt-3">
                <div className="row create-form-row">
                    <div className="col">
                        기간 설정<span className="required">*</span>
                    </div>
                </div>
                <div className="challenge-category-wrapper" style={{ marginTop: "0.4rem", paddingLeft: "0.62rem" }}>
                    {challengePeriods.map((period) => (
                        <div
                            key={period.label}
                            className={`challenge-category ${selectedPeriod.label === period.label ? 'active' : ''}`}
                            onClick={() => handlePeriodSelect(period)}  // 올바른 핸들러 사용
                        >
                            {period.label}
                        </div>
                    ))}
                </div>
                <div className="create-form-section mt-3">
                    <div className="row create-form-row">
                        <div className="col">
                            시작 날짜 선택<span className="required">*</span>
                        </div>
                    </div>
                    <div className="text-muted ms-1" style={{ fontSize: "12px", color: "#888" }}>챌린지를 시작할 날짜를 선택하세요.</div>
                    <div className="challenge-category-wrapper" style={{ marginTop: "0.4rem", paddingLeft: "0.62rem" }}>
                        {availableDates.map((item) => (
                            <div
                                key={item.date.toISOString()}
                                className={`challenge-category ${isDateSelected(item.date) ? 'active' : ''}`}  // 올바른 비교 함수 사용
                                onClick={() => handleDateSelect(item.date.toDateString())}
                            >
                                {item.label}
                            </div>
                        ))}
                    </div>
                </div>
                {selectedDate && selectedPeriod && (
                    <div className="ms-1 mt-2" style={{ fontSize: "14px", color: "#333" }}>
                        챌린지 기간: {getChallengePeriodRange(selectedDate, selectedPeriod.dayCount)}
                    </div>
                )}

                {/* <div className="row">
                    <div className="col">
                        <input className="form-create-input" type="text" name="category" value={data.category} onChange={handleChange} />
                    </div>
                </div> */}
            </div>
            <div className="create-form-section" style={{ marginTop: "1rem" }}>
                <div className="row create-form-row">
                    <div className="col">
                        인증 방법<span className="required">*</span>
                    </div>
                </div>
                <div className="row mt-2">
                    <div className="col">
                        <textarea className="form-create-input" name="authMethod" value={data.authMethod} onChange={handleChange} />
                    </div>
                </div>
                <div className="col text-end" style={{ fontSize: "12px", color: "#888" }}>
                    <span className="char-count">{data.authMethod.length}/{maxContentLength}</span>
                </div>
                <div className="ms-1" style={{ fontSize: "12px", color: "#888" }}>챌린지가 시작되면 인증 방법은 수정할 수 없습니다</div>
                <div className="ms-1" style={{ fontSize: "12px", color: "#888" }}>참여자들이 혼란 없이 인증할 수 있도록 명확한 기준을 입력해주세요</div>
                <div className="ms-1" style={{ fontSize: "12px", color: "#888" }}>사용자 간 분쟁에 대해서는 FLOG가 개입하지 않습니다</div>
            </div>
            <div className="create-form-section mt-3">
                <div className="row">
                    <div className="col">
                        인증샷 예시
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <ExampleImages
                            onImageSelect={handleExampleImagesSelect}
                            initialSuccessImg={data.successImg}
                            initialFailImg={data.failImg}
                        />
                    </div>
                </div>
            </div>
            <div className="create-form-section mt-3" style={{ paddingBottom: "2rem" }}>
                <div className="row create-form-row">
                    <div className="col">
                        챌린지 소개
                    </div>
                </div>

                <div className="row">
                    <div className="col ms-1" style={{ fontSize: "12px", color: "#888" }}>
                        사진과 글을 추가해 챌린지를 소개해보세요
                        혹시 알아요? <br />리더님의 글에 반해서 의지가 불타오를지!
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col">
                        <textarea className="form-create-input" name="content" value={data.content} onChange={handleChange} />
                    </div>
                </div>
                <div className="row">
                    <div className="col text-end" style={{ fontSize: "14px", color: "#888" }}>
                        <span className="char-count">{data.content.length}/{maxContentLength}</span>
                    </div>
                </div>
            </div>


        </>
    );
}

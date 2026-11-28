import { useState, useEffect } from "react";
import "../css/CreateChallenge.css";
import ThumbnailSelector from "../../commons/components/ThumbnailSelector";

const challengeCategories = ['운동', '식습관', '생활', '정서', '취미', '기타'];

export default function Step2({ data, setData }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    };

    // data.category에서 초기값을 가져오도록 수정
    const [selectedCategory, setSelectedCategory] = useState(data.category || '운동');
    const [limitEnabled, setLimitEnabled] = useState(data.capacity !== '' && data.capacity !== '10');
    const [maxPeople, setMaxPeople] = useState(data.capacity || '');

    // data.category가 변경되면 selectedCategory도 동기화
    useEffect(() => {
        if (data.category) {
            setSelectedCategory(data.category);
        }
    }, [data.category]);

    // data.capacity가 변경되면 maxPeople도 동기화
    useEffect(() => {
        if (data.capacity && data.capacity !== '10') {
            setMaxPeople(data.capacity);
            setLimitEnabled(true);
        }
    }, [data.capacity]);

    const handleMainImageChange = (imageUrl, file) => {
        setData(prev => ({
            ...prev,
            mainImg: file
        }));
    };

    return (
        <>
            <div style={{ fontSize: "18px", marginTop: "12px" }}>이 챌린지에 참여하기 위한</div>
            <div style={{ fontSize: "18px" }}>조건은 무엇인가요?</div>

            <div className="create-form-section mt-3">
                <div className="row create-form-row">
                    <div className="col">
                        카테고리 선택<span className="required">*</span>
                    </div>
                </div>
                <small className="text-muted">어느 카테고리에 챌린지를 노출할까요?</small>
                <div className="challenge-category-wrapper" style={{ marginTop: "0.4rem", paddingLeft: "0.62rem" }}>
                    {challengeCategories.map((category) => (
                        <div
                            key={category}
                            className={`challenge-category ${selectedCategory === category ? 'active' : ''}`}
                            onClick={() => {
                                setSelectedCategory(category);
                                setData((prev) => ({ ...prev, category }));
                            }}
                        >
                            {category}
                        </div>
                    ))}
                </div>
            </div>

            <div className="row mt-4">
                <div className="col">
                    예치금<span className="required">*</span>
                </div>
            </div>
            <small className="text-muted">
                고정 예치금은 최소 1천원부터 가능합니다. (천원 단위 가능)
            </small>
            <div className="row">
                <div className="col">
                    <div className="deposit-input-wrapper">
                        <input
                            type="number"
                            name="feePoint"
                            className="deposit-input"
                            value={data.feePoint || ""}
                            onChange={handleChange}
                            min={1000}
                            placeholder="1,000"
                        />
                        <span className="deposit-unit">포인트</span>
                    </div>
                </div>
            </div>

            <div>
                <div className="row mt-4">
                    <div className="col d-flex justify-content-between align-items-center">
                        <div>
                            <div className="">최대 모집 인원 설정하기</div>
                            <small className="text-muted">
                                참가자 모집 인원을 제한하고 싶은 경우 설정할 수 있어요. (최소 2명 ~ 최대 20명)
                            </small>
                        </div>
                        <label className="form-switch">
                            <input
                                type="checkbox"
                                checked={limitEnabled}
                                onChange={() => {
                                    setLimitEnabled(!limitEnabled);
                                    if (limitEnabled) {
                                        // 비활성화할 때 기본값으로 리셋
                                        setData((prev) => ({ ...prev, capacity: '10' }));
                                        setMaxPeople('');
                                    }
                                }}
                            />
                        </label>
                    </div>
                </div>

                {limitEnabled && (
                    <div className="row mt-2">
                        <div className="col">
                            <input
                                type="number"
                                name="capacity"  // name 속성 추가
                                className="form-control"
                                placeholder="2~20명"
                                min={2}
                                max={20}
                                value={maxPeople}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setMaxPeople(value);
                                    setData((prev) => ({ ...prev, capacity: value }));
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>

            <div className="row">
                <div className="col">
                    {/* <div className="d-flex align-items-center justify-content-between gap-3"> */}
                    <div className="d-flex align-items-center justify-content-between gap-3">
                        {/* 텍스트 설명 */}
                        <div className="flex-grow-1">
                            <div style={{ paddingBottom: '0.62rem' }}>대표사진<span className="required">*</span></div>
                            <div style={{ fontSize: '14px', color: '#777', lineHeight: '1.4' }}>
                                챌린지를 한눈에 보여줄 수 있는 사진을 선택해주세요
                            </div>
                            <div style={{ fontSize: '14px', color: '#777', lineHeight: '1.4' }}>
                                눈에 띄는 썸네일이 참여율을 높여줘요!
                            </div>
                        </div>

                        {/* 썸네일 이미지 */}
                        <div style={{ flexShrink: 0 }}>
                            {/* <ThumbnailSelector
                                image={data.thumbnail}
                                onImageChange={(imageUrl, file) => {
                                    setData((prev) => ({ ...prev, thumbnail: imageUrl, thumbnailFile: file }));
                                }}
                            /> */}
            <ThumbnailSelector 
                image={data.mainImg ? URL.createObjectURL(data.mainImg) : null}
                onImageChange={handleMainImageChange} 
                
            />                            
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

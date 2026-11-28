import React from 'react';
import '../../css/guide/GuideOverlay.css'

const GuideOverlay = ({ isVisible, onClose, steps, currentStep, setCurrentStep }) => {
    if (!isVisible || !steps || steps.length === 0) return null;

    const currentGuide = steps[currentStep];

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            onClose();
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const skipGuide = () => {
        onClose();
    };

    // 타겟 요소의 위치를 계산하여 말풍선 위치 결정
    const getTooltipStyle = () => {
        if (!currentGuide.target) {
            return {
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 1002
            };
        }

        const targetElement = document.querySelector(currentGuide.target);
        if (!targetElement) {
            return {
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 1002
            };
        }

        const rect = targetElement.getBoundingClientRect();
        const tooltipOffset = 20;
        
        let style = {
            position: 'fixed',
            zIndex: 1002
        };

        switch (currentGuide.position) {
            case 'top':
                style.bottom = `${window.innerHeight - rect.top + tooltipOffset}px`;
                style.left = `${rect.left + rect.width / 2}px`;
                style.transform = 'translateX(-50%)';
                break;
            case 'bottom':
                style.top = `${rect.bottom + tooltipOffset}px`;
                style.left = `${rect.left + rect.width / 2}px`;
                style.transform = 'translateX(-50%)';
                break;
            case 'left':
                style.right = `${window.innerWidth - rect.left + tooltipOffset}px`;
                style.top = `${rect.top + rect.height / 2}px`;
                style.transform = 'translateY(-50%)';
                break;
            case 'right':
                style.left = `${rect.right + tooltipOffset}px`;
                style.top = `${rect.top + rect.height / 2}px`;
                style.transform = 'translateY(-50%)';
                break;
            default:
                style.top = '50%';
                style.left = '50%';
                style.transform = 'translate(-50%, -50%)';
        }

        return style;
    };

    // 하이라이트 스타일 계산
    const getHighlightStyle = () => {
        if (!currentGuide.target) return {};

        const targetElement = document.querySelector(currentGuide.target);
        if (!targetElement) return {};

        const rect = targetElement.getBoundingClientRect();
        const padding = 8;

        return {
            position: 'fixed',
            top: `${rect.top - padding}px`,
            left: `${rect.left - padding}px`,
            width: `${rect.width + padding * 2}px`,
            height: `${rect.height + padding * 2}px`,
            zIndex: 1001,
            pointerEvents: 'none'
        };
    };

    return (
        <div className="guide-overlay">
            {/* 어두운 반투명 배경 */}
            <div className="guide-backdrop" onClick={skipGuide}></div>
            
            {/* 타겟 요소 하이라이트 */}
            {currentGuide.target && (
                <div 
                    className="guide-highlight" 
                    style={getHighlightStyle()}
                ></div>
            )}
            
            {/* 가이드 말풍선 */}
            <div className="guide-tooltip" style={getTooltipStyle()}>
                <div className="guide-content">
                    <div className="guide-header">
                        <h5 className="guide-title">{currentGuide.title}</h5>
                        <button className="guide-close-btn" onClick={skipGuide}>
                            <i className="fa-solid fa-times"></i>
                        </button>
                    </div>
                    <p className="guide-description">{currentGuide.description}</p>
                    
                    <div className="guide-actions">
                        <div className="guide-progress">
                            <span>{currentStep + 1} / {steps.length}</span>
                            <div className="guide-progress-bar">
                                <div 
                                    className="guide-progress-fill"
                                    style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                        <div className="guide-buttons">
                            {currentStep > 0 && (
                                <button className="guide-btn guide-btn-secondary" onClick={prevStep}>
                                    이전
                                </button>
                            )}
                            <button className="guide-btn guide-btn-primary" onClick={nextStep}>
                                {currentStep === steps.length - 1 ? '완료' : '다음'}
                            </button>
                            <button className="guide-btn guide-btn-text" onClick={skipGuide}>
                                건너뛰기
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GuideOverlay;
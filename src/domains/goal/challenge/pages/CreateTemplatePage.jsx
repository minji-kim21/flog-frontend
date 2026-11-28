import { useNavigate, useParams } from "react-router-dom";
import GoalProcessBar from "../../commons/components/GoalProcessBar";
import GoalTopBar from "../../commons/components/GoalTopBar";
import { useState } from "react";
import Step1 from "../components/Step1";
import Step2 from "../components/Step2";
import Step3 from "../components/Step3";
import { useSelector } from "react-redux";
import useChallenge from "../service/Challenge";
import CommonCreateGoalHeader from "../../commons/components/CommonCreateGoalHeader";

export default function CreateTemplatePage() {

    const { id } = useSelector(state => state.auth);
    const Challenge = useChallenge();
    const initPeriods = { label: '3일 동안', dayCount: 3 };

    // 1. 먼저 useParams로 step 가져오기
    const { step } = useParams();
    const navigate = useNavigate();
    const numericStep = Number(step?.replace("step", "")) || 1;

    // 2. formData 상태 선언
    const [formData, setFormData] = useState({
        creatorId: id,
        startDate: '',
        endDate: '',
        category: '운동',
        title: '',
        authMethod: '',
        content: '',
        capacity: '10',
        feePoint: '',
        mainImg: null,
        successImg: null,
        failImg: null,
        selectedPeriod: initPeriods || null,
        selectedDate: null,
        checks: {
            positive: false,
            responsible: false,
            fairReview: false,
        }
    });
    // console.log(formData.get('mainImg'));
    console.log(formData);
    // 3. 유효성 검사 (formData와 numericStep 사용)
    const validateStep = (currentStep) => {
        switch (currentStep) {
            case 1:
                return !!(formData.title && formData.authMethod && formData.startDate && formData.endDate);
            case 2:
                return !!(formData.mainImg && formData.feePoint);
            case 3:
               return !!(formData.checks?.positive && formData.checks?.responsible && formData.checks?.fairReview);
            default:
                return false;
        }
    };

    const isNextDisabled = !validateStep(numericStep);
    console.log("formData", formData);

    // 파일 필드 상태 관리 (이제 불필요할 수 있음)
    const [mainImg, setMainImg] = useState(null);
    const [successImg, setSuccessImg] = useState(null);
    const [failImg, setFailImg] = useState(null);

    const handleSubmit = async () => {
        try {
            const response = await Challenge.createChallenge(formData);
            console.log('챌린지 생성 성공:', response);
            alert('챌린지가 성공적으로 생성되었습니다!');
            const challengeId = response.challengeId;


            navigate('/goal/myChallenge'); // 성공 후 이동
        } catch (error) {
            console.error('챌린지 생성 실패:', error);
            alert(`챌린지 생성 실패: ${error.message}`);
        }
    };

    const goNext = () => {
        if (numericStep < 3) {
            navigate(`/goal/leader/createtemplate/step${numericStep + 1}`);
        } else {
            handleSubmit(); // 마지막 단계
        }
    };

    const goBack = () => {
        if (numericStep > 1) {
            navigate(`/goal/leader/createtemplate/step${numericStep - 1}`);
        }
    };

    return (
        <>
        <div className="container px-0">
            <CommonCreateGoalHeader title="챌린지 생성" />
        </div>
            <div className="container" style={{ color: 'RGB(35,31,32)' }}>                
                

                {/* numericStep에 따라 단계별 폼 분기 */}

                {numericStep === 1 && <Step1 data={formData} setData={setFormData} />}
                {numericStep === 2 && <Step2 data={formData} setData={setFormData} />}
                {numericStep === 3 && <Step3 data={formData} setData={setFormData} />}
                <GoalProcessBar
                    step={numericStep}
                    onNext={goNext}
                    onPrev={goBack}
                    isLastStep={numericStep === 3}
                    isNextDisabled={isNextDisabled}
                />
            </div>
        </>
    );
}
import { Route, Routes } from "react-router-dom";
import ChallengeListPage from "../domains/goal/commons/pages/ChallengeListPage";
import ChallengeMain from "../domains/goal/commons/pages/ChallengeMain";
import ChallengeDetailPage from "../domains/goal/commons/pages/ChallengeDetailPage";
import ChallengeMyPage from "../domains/goal/commons/pages/ChallengeMyPage";
import CreateTemplatePage from "../domains/goal/challenge/pages/CreateTemplatePage";
import MyChallengePage from "../domains/goal/challenge/pages/MyChallengePage";
import ChallengePaymentPage from "../domains/goal/point/pages/ChallengePaymentPage";
import PaymentSuccessPage from "../domains/goal/point/pages/PaymentSuccessPage";
import MyParticipation from "../domains/goal/participation/pages/MyParticipation";
import ParticipationDetail from "../domains/goal/participation/pages/ParticipationDetail";
import PointChargingPage from "../domains/goal/point/pages/PointChargingPage";
import ChargeSuccessPage from "../domains/goal/point/pages/ChargeSuccessPage";
import PointHistoryPage from "../domains/goal/point/pages/PointHistoryPage";
import AuthDetail from "../domains/goal/participation/pages/AuthDetail";
import MyStatisticsPage from "../domains/goal/participation/pages/MyStatisticsPage";
import PointHistory from "../domains/goal/point/pages/PointHistory";
import ChallengeRefundApp from "../domains/goal/point/pages/ChallengeRefundApp";
import TossSuccessPage from "../domains/goal/point/pages/TossSuccessPage";
import TossFailPage from "../domains/goal/point/pages/TossFailPage";


export default function GoalRoutes() {
    return (
        <Routes>
            {/* 일반 유저용 */}
            <Route path="/" element={<ChallengeMain />} />
            <Route path="/challengeList" element={<ChallengeListPage />} />
            <Route path="/challenge/detail/:challengeId" element={<ChallengeDetailPage />} />
            <Route path="/myPage" element={<ChallengeMyPage />} />

            {/* 바꾼 충전 */}
            <Route path="/pointCharge" element={<PointChargingPage />} />
            <Route path="/pointCharge/success" element={<ChargeSuccessPage />} />
            <Route path="/pointHistory" element={<PointHistoryPage />} />

            {/* 토스 결제 */}
            <Route path="/toss/success" element={<TossSuccessPage />} />
            <Route path="/toss/fail" element={<TossFailPage />} />

            {/* 챌린지 개설 */}
            <Route path="/leader/createtemplate/:step" element={<CreateTemplatePage />} />

            {/* 참여 인증용 */}
            <Route path="/participation" element={<MyParticipation />} />
            <Route path="/participation/detail/:participationId" element={<AuthDetail />} />   
            {/* <Route path="/challenges/:challengeId/auth/:participationId" element={<ChallengeAuthPage />} /> */}
            {/* 기타 */}
            <Route path="/challenge/:challengeId/payment" element={<ChallengePaymentPage />} />
            <Route path="/challenge/payment/success" element={<PaymentSuccessPage />} />
            <Route path="/myChallenge" element={<MyChallengePage />} />

            {/* 테스트 */}
            <Route path="/participation/:participationId/detail" element={<ParticipationDetail />} />
            <Route path="/statistics" element={<MyStatisticsPage />} />
            <Route path="/pointHistory2" element={<PointHistory />} />
            <Route path="/refund" element={<ChallengeRefundApp />} />
        </Routes>
    )
}
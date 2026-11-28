import React, { useEffect, useState } from "react";
import useMyChallenge from "../service/MyChallenge";
import ChallengeCard from "../components/ChallengeCard";
import "../css/MyChallengePage.css";
import { useNavigate } from "react-router-dom";
import MyChallengeTopBar from "../../commons/components/MyChallengeTopBar";
import useAuthRedirect from "../../commons/services/AuthRedirect";
import CommonGoalHeader from "../../commons/components/CommonGoalHeader";
import FloatingBtnMyChallenge from "../../commons/components/FloatingBtnMyChallenge";
import BottomNavigation from "../../../../commons/components/BottomNavigation";
import CommonNaviGoalHeader from "../../commons/components/CommonNaviGoalHeader";
export default function MyChallengePage() {
    const navigate = useNavigate();
    useAuthRedirect();
    const { getMyPageChallenges } = useMyChallenge();
    const [tab, setTab] = useState("UPCOMING"); // 시작 전, 진행 중, 완료
    const [filter, setFilter] = useState("ALL"); // 전체, 참여, 개설

    const [challenges, setChallenges] = useState({
        created: { upcoming: [], ongoing: [], completed: [] },
        participated: { upcoming: [], ongoing: [], completed: [] },
        hostNotJoined: []
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getMyPageChallenges();
                setChallenges(data);
            } catch (err) {
                console.error("챌린지 로딩 실패:", err);
            }
        };
        fetchData();
    }, []);

    const handleCreateTemplate = () => {
        navigate("/goal/leader/createtemplate/step1");
    };

    // 필터링 로직 함수
    const getFilteredChallenges = () => {
        const participatedChallenges = challenges.participated[tab.toLowerCase()];
        const createdAndJoinedChallenges = challenges.created[tab.toLowerCase()].filter(c => c.hostJoinedStatus === "JOINED");
        
        switch (filter) {
            case 'PARTICIPATED':
                return participatedChallenges;
            case 'CREATED':
                return createdAndJoinedChallenges;
            case 'ALL':
            default:
                return [...participatedChallenges, ...createdAndJoinedChallenges];
        }
    };

    // 필터링된 챌린지 리스트
    const visibleChallenges = getFilteredChallenges();

    // 아직 호스트가 참여하지 않은 챌린지 (개설자는 보이지만, 참여해야 열리는 챌린지)
    const pendingChallenges = challenges.hostNotJoined.filter(c => c.challengeStatus === tab);

    // 각 필터별 챌린지 개수 계산
    const getChallengeCount = (filterType) => {
        const participatedCount = challenges.participated[tab.toLowerCase()].length;
        const createdCount = challenges.created[tab.toLowerCase()].filter(c => c.hostJoinedStatus === "JOINED").length;
        
        switch (filterType) {
            case 'PARTICIPATED':
                return participatedCount;
            case 'CREATED':
                return createdCount;
            case 'ALL':
            default:
                return participatedCount + createdCount;
        }
    };

    return (
        <>
        <div className="container px-0">
        <CommonNaviGoalHeader title="참여 현황" link="/goal" />     
        {/* <CommonGoalHeade title="참여 현황" /> */}
        </div>
        <div className="container">
            <BottomNavigation />
        </div>
            <div className="container" style={{ paddingBottom: "1rem" }   }>

                <div className="my-challenge-page" >

                    {/* 탭 선택 (시작 전 / 진행 중 / 완료) */}
                    <div className="status-tabs">
                        {['UPCOMING', 'ONGOING', 'COMPLETED'].map(status => (
                            <div
                                key={status}
                                className={`status-tab ${tab === status ? 'active' : ''}`}
                                onClick={() => setTab(status)}
                            >
                                {status === 'UPCOMING' ? '시작 전' : status === 'ONGOING' ? '진행 중' : '완료'}
                                {/* ({getChallengeCount('ALL')}) */}
                            </div>
                        ))}
                    </div>

                    {/* 필터 선택 (전체 / 참여 / 개설) */}
                    <div className="filter-buttons">
                        {['ALL', 'PARTICIPATED', 'CREATED'].map(f => (
                            <button
                                key={f}
                                className={filter === f ? 'active' : ''}
                                onClick={() => setFilter(f)}
                            >
                                {f === 'ALL' ? '전체' : f === 'PARTICIPATED' ? '참여' : '개설'}
                                ({getChallengeCount(f)})
                            </button>
                        ))}
                    </div>

                    {/* 보류된 챌린지 (개설한 챌린지만 표시) */}
                    {filter !== 'PARTICIPATED' && pendingChallenges.length > 0 && (
                        <section className="pending-section">
                          <div  style={{
                            fontSize: "1rem",
                            fontWeight: 700,
                            color: "#3e3e3e",
                            marginBottom: "0.5rem",
                            paddingLeft : "0.5rem"
                        }}>개설 대기중인 챌린지</div>
                            <div className="card-list">
                                {pendingChallenges.map(ch => (
                                    <ChallengeCard key={ch.id} data={ch} isPending />
                                ))}
                            </div>
                        </section>
                    )}

                    {/* 참여/개설 챌린지 */}
                    <section>
                        {/* <h5>챌린지 목록</h5> */}
                        <div  style={{
                            fontSize: "1rem",
                            fontWeight: 700,
                            color: "#3e3e3e",
                            marginBottom: "0.5rem",
                            paddingLeft : "0.5rem"
                        }}>챌린지 목록</div>
                        <div className="card-list">
                            {visibleChallenges.length === 0 ? (
                                <div className="empty-msg">표시할 챌린지가 없습니다.</div>
                            ) : (
                                visibleChallenges.map(ch => (
                                    <ChallengeCard key={ch.id} data={ch} />
                                ))
                            )}
                        </div>
                    </section>
                    {/* <button className="fixed-bottom-button ttt" onClick={handleCreateTemplate}>
                        + 챌린지 개설하기
                    </button> */}
                    <FloatingBtnMyChallenge />
                </div>
            </div>
        </>
    );
}

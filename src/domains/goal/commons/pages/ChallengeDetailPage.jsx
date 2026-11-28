import { useNavigate, useParams } from "react-router-dom";
import TopNavigation from "../../../../commons/components/TopNavigation";
import BottomNavigation from "../../../../commons/components/BottomNavigation";
import "../css/ChallengeDetailPage.css";
import { useEffect, useState } from "react";
import useChallenge from "../../challenge/service/Challenge";
import "../css/ExampleImages.css";
import "../css/ChallengeDetailPage2.css";
import RefundBar from "../../challenge/components/ChallengeRefundBar";
import ParticipationBottomBar from "../components/ParticipationBottomBar";
import { calcDayCount, formatDateWithDay, getDurationLabel } from "../../challenge/service/GetChallengePeriodRange";
import baseURL from "../../../../commons/util/apiBaseURL";
import CommonGoalHeader from "../components/CommonGoalHeader";
import ChallengeDeleteModal from "../components/ChallengeDeleteModal";


export default function ChallengeDetail() {
    const { challengeId } = useParams();
    const navigate = useNavigate();
    const { getChallengeById, joinChallenge, hostJoinChallenge, deleteChallenge } = useChallenge();

    const [challengeData, setChallengeData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [openDelete, setOpenDelete] = useState(false);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        fetchChallengeDetail();
    }, [challengeId]);


    const fetchChallengeDetail = async () => {
        try {
            setLoading(true);
            setError(null);

            const result = await getChallengeById(challengeId);

            if (result.success) {
                setChallengeData(result.data);
                console.log(`요청데이터` + result.data);
            } else {
                setError(result.message || '챌린지 정보를 불러올 수 없습니다.');
            }
        } catch (err) {
            setError('네트워크 오류가 발생했습니다.');
            console.error('Challenge detail fetch error:', err);
        } finally {
            setLoading(false);
        }
    };


    const handleHostJoin = async () => {
        try {
            const result = await hostJoinChallenge(challengeId);

            if (result.success) {
                alert('챌린지에 참여하여 공개되었습니다!');
                fetchChallengeDetail(); // 데이터 갱신                
            } else {
                alert(result.message || '참여에 실패했습니다.');
            }
        } catch (err) {
            alert('참여 중 오류가 발생했습니다.');
            console.error('Host join error:', err);
        }
    };


    // 기존의 handleJoin 함수 추가 (누락된 부분)
    const handleJoin = async () => {
        try {
            const result = await joinChallenge(challengeId);
            if (result.success) {
                alert('챌린지 참여 완료! 💪');
                fetchChallengeDetail();
            } else {
                alert(result.message || '참여 실패');
            }
        } catch (err) {
            alert('오류 발생');
        }
    };

    const handleEdit = () => {
        navigate(`/challenge/${challengeId}/edit`);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };


    const getStatusBadge = (status) => {
        const statusMap = {
            'UPCOMING': { text: '시작 예정', className: 'status-upcoming' },
            'ONGOING': { text: '진행 중', className: 'status-ongoing' },
            'COMPLETED': { text: '완료됨', className: 'status-completed' }
        };

        const statusInfo = statusMap[status] || { text: status, className: 'status-default' };
        return <span className={`status-badge ${statusInfo.className}`}>{statusInfo.text}</span>;
    };

    if (loading) {
        return (
            <div className="challenge-detail-container">
                <div className="loading">로딩 중...</div>
            </div>
        );
    }

    if (error) {
        return (
            navigate("/error")
        );
    }

    if (!challengeData) {
        return (
            <div className="challenge-detail-container">
                <div className="error">챌린지 정보를 찾을 수 없습니다.</div>
            </div>
        );
    }

    const { challenge, participants, permissions } = challengeData;


    const dayCount = calcDayCount(challenge.startDate, challenge.endDate);
    const periodRange = `${formatDateWithDay(challenge.startDate)} - ${formatDateWithDay(challenge.endDate)}`;
    const periodLabel = `매일, ${getDurationLabel(dayCount)}`;

    // 📌 간단한 정보 객체 (복잡한 가공 없이)
    const participationInfo = {
        periodRange: `${formatDateWithDay(challenge.startDate)} - ${formatDateWithDay(challenge.endDate)}`,
        periodLabel: `매일, ${getDurationLabel(dayCount)}`,
        startDate: challenge.startDate,
        endDate: challenge.endDate,
        dayCount: dayCount,

        // 챌린지 기본 정보 (추가)
        challengeId: challenge.id,
        challengeTitle: challenge.title,
        feePoint: challenge.feePoint,
        creatorId: challenge.creatorId,
        mainImg: challenge.mainImg,
        capacity: challenge.capacity,
        currentParticipants: challenge.currentParticipants,


        // 필요한 정보들 그대로 전달
        // feePoint: challenge.feePoint,
        permissions: permissions,
        hostJoinedStatus: challenge.hostJoinedStatus,
        participationType: challenge.participationType,
        challengeStatus: challenge.challengeStatus
    };

    const leader = {
        id: challenge.creatorId,
        nickname: challenge.creatorNickname,
        img: challenge.creatorImg,
        createdCount: challenge.creatorCreatedCount,
        avgRating: challenge.creatorAvgRating,
    };

    // 삭제 핸들러 함수 추가
    const handleDelete = async () => {
        setDeleting(true);
        try {
            const result = await deleteChallenge(challengeId);
            if (result.success) {
                alert("삭제되었습니다.");
                navigate("/goal/myChallenge");
            } else {
                alert("삭제 실패");
            }
        } catch (err) {
            alert("삭제 중 오류 발생");
        } finally {
            setDeleting(false);
            setOpenDelete(false);
        }
    };

    return (
        <>
            <div className="container px-0">
                <CommonGoalHeader title={challenge.title} />
            </div>
            <div className="container">

                <ParticipationBottomBar
                    participationInfo={participationInfo}
                    onJoinChallenge={handleJoin}
                    onHostJoin={handleHostJoin}
                />
                {/* <ParticipationBottomBar
                    periodRange={periodRange}
                    periodLabel={periodLabel}
                /> */}
            </div>
            <div className="challenge-imagee">
                <img
                    src={challenge.mainImg || '/default-challenge.png'}
                    alt={challenge.title}

                />
                {/* onError={(e) => {
                        e.target.src = '/default-challenge.png';
                    }} */}
            </div>
            <div className="challenge-guide">
                <div className="challenge-meta">
                    <span className="category">{challenge.category}</span>
                    {getStatusBadge(challenge.challengeStatus)}
                    {!permissions.isPublic && (
                        <span className="privacy-badge">챌린지에 참여해야 공개되요</span>
                    )}
                </div>

                {/* <h1 className="challenge-title">{challenge.title}</h1> */}
                {/* 챌린지 제목 부분 근처에 */}
                <h1 className="challenge-title" style={{ position: 'relative' }}>
                    {challenge.title}
                    {challenge.currentParticipants === 0 && permissions.isCreator && (
                        <button
                            onClick={() => setOpenDelete(true)}
                            style={{
                                position: 'absolute',
                                right: 0,
                                top: 0,
                                padding: '6px 12px',
                                fontSize: '13px',
                                color: '#ff6b6b',
                                backgroundColor: '#fff',
                                border: '1px solid #ff6b6b',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            삭제
                        </button>
                    )}
                </h1>
                <div className="challenge-stats">
                    <div className="stat-item">
                        <span className="stat-label">참여자</span>
                        <span className="stat-value">
                            {challenge.currentParticipants} / {challenge.capacity}명
                        </span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">참가비</span>
                        <span className="stat-value">{challenge.feePoint.toLocaleString()}P</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">생성자</span>
                        <span className="stat-value">{challenge.creatorNickname}</span>
                    </div>
                </div>

                <div className="challenge-period">
                    <span>📅 {formatDate(challenge.startDate)} ~ {formatDate(challenge.endDate)}</span>
                </div>
            </div>
            <div className="challenge-divide" />
            <div className="challenge-guide">
                <h4 className="guide-title" style={{ color: "#212121e8" }}>챌린지 리더<span><i className="ri-arrow-right-s-line" /></span></h4>
                <div className="leader-card" role="button" >
                    <div className="leader-left">
                        {leader.img === null ? (
                            <div
                                className="rounded-circle bg-light border d-flex align-items-center justify-content-center"
                                style={{ width: '4rem', height: '4rem' }}
                            >
                                <i className="fa-solid fa-user fs-3 text-muted"></i>
                            </div>

                        ) : (
                            <img
                                className="leader-avatar"
                                src={`${baseURL}${leader.img}`}
                                alt={leader.nickname}
                            />
                        )}
                        <div className="leader-meta">
                            <div className="leader-name">{leader.nickname}</div>
                            <span className="leader-badge">충전도 100%</span>
                        </div>
                    </div>

                    <div className="leader-stats">
                        <div className="stat">
                            <div className="label">챌린지개설</div>
                            <div className="value">{(leader.createdCount ?? 0).toLocaleString()}</div>
                        </div>
                        <div className="divider" />
                        <div className="stat">
                            <div className="label">평점</div>
                            <div className="value">
                                {leader.avgRating != null ? Number(leader.avgRating).toFixed(2) : "–"}
                            </div>
                        </div>
                    </div>
                </div>
                {/* <div className="guide-text">
   
                </div> */}
            </div>
            <div className="challenge-divide" />
            <div className="challenge-guide">
                <h4 className="guide-title" style={{ color: "#212121e8" }}>이런 챌린지를 할 거에요</h4>
                {/* <div className="guide-text">단순한 결심으론 부족하죠</div> */}
                <div className="guide-text">
                    {challenge.content.split('\n').map((line, index) => (
                        <p key={index}>{line}</p>
                    ))}
                </div>
            </div>
            <div className="challenge-divide" />
            <div className="challenge-guide">
                <h4 className="guide-title" style={{ color: "#212121e8" }}>무언가를 걸면 나도 달라집니다</h4>
                <div className="guide-text">단순한 결심으론 부족하죠</div>
                <div className="guide-text">FLOG에서는 나 자신에게 책임을 걸고 시작합니다</div>
                <div className="guide-text">80% 이상 성공하면 약속을 지켜낸 보상을</div>
                <div className="guide-text">100% 달성 시엔 추가 상금도 받을 수 있어요</div>
            </div>
            <div className="challenge-divide" />
            <div className="challenge-guide">
                <h4 className="guide-title" style={{ color: "#212121e8" }}>챌린지 환급 안내</h4>
                <div className="row" style={{ paddingLeft: '0.64rem' }}>
                    <div className="col-4 guide-mid-title">
                        100% 성공
                    </div>
                    <div className="col guide-text">
                        예치금 전액 환급 + 상금 지급
                    </div>
                </div>
                <div className="row" style={{ paddingLeft: '0.64rem' }}>
                    <div className="col-4 guide-mid-title">
                        80% 이상 성공
                    </div>
                    <div className="col guide-text">
                        예치금 전액 환급
                    </div>
                </div>
                <div className="row" style={{ paddingLeft: '0.64rem' }}>
                    <div className="col-4 guide-mid-title">
                        80% 미만 성공
                    </div>
                    <div className="col guide-text">
                        성공률만큼 예치금 일부 환급
                    </div>
                </div>
            </div>
            <RefundBar />
            <div className="challenge-divide" />
            <div className="challenge-guide" style={{ padding: "1rem" }}>
                <h4 className="guide-title" style={{ color: "#212121e8" }}>이렇게 인증해 주세요</h4>
                {/* 성공/실패 이미지 */}
                {challenge.authMethod && (<div className="guide-box">{challenge.authMethod}</div>)}
                <div className="d-flex justify-content-center align-items-center flex-column">
                    {(challenge.successImg || challenge.failImg) && (
                        <div className="upload-row" style={{ display: "flex", gap: "1rem" }}>
                            {challenge.successImg && (
                                <div className="upload-box">
                                    <div className="image-preview-wrapper">
                                        <img src={challenge.successImg} alt="성공 예시" className="preview-img" />
                                        <div className="bottom-bar success">
                                            <div className="bottom-button">
                                                <i className="bi bi-check-lg"></i>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {challenge.failImg && (
                                <div className="upload-box">
                                    <div className="image-preview-wrapper">
                                        <img src={challenge.failImg} alt="실패 예시" className="preview-img" />
                                        <div className="bottom-bar fail">
                                            <div className="bottom-button">
                                                <i className="bi bi-x-lg" style={{ fontSize: "0.86rem" }}></i>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
                {/* <div>인증 유의 사항</div> */}
            </div>
            <div className="challenge-divide" />
            <div className="challenge-guide" style={
                challenge.currentParticipants === 0 && permissions.isCreator
                    ? { paddingBottom: "2rem" }
                    : {}
            }>
                <h4 className="guide-title" style={{ color: "#212121e8" }}>챌린지 시작 전에 꼭 확인해 주세요!</h4>
                <ul className="guide-list">
                    <li>
                        <i className="bi bi-check-lg"></i>
                        동일한 이미지를 반복 제출하면 인증 요청 또는 <br />활동 제한 조치가 있을 수 있어요
                    </li>
                    <li>
                        <i className="bi bi-check-lg"></i>
                        인증은 매일<strong>&nbsp;00:00 ~ 23:59&nbsp;</strong>사이 1회만 인정돼요
                    </li>
                    <li>
                        <i className="bi bi-check-lg"></i>
                        매일 한 번, 나만의 인증 이미지를 남겨 주세요
                    </li>
                    <li>
                        <i className="bi bi-check-lg"></i>
                        사진첩에 저장된 이미지도 제출할 수 있어요
                    </li>
                    <li>
                        <i className="bi bi-check-lg"></i>
                        공휴일은 쉬어가도 괜찮아요
                    </li>
                    <li>
                        <i className="bi bi-check-lg"></i>
                        인증 이미지는 같은 챌린지 참가자끼리만 볼 수 있어요
                    </li>
                </ul>
            </div>
            {/* <div className="challenge-divide" />
            <div className="challenge-guide" style={
                challenge.currentParticipants === 0 && permissions.isCreator
                    ? { paddingBottom: "calc(2.2rem + env(safe-area-inset-bottom))" }
                    : {}
            }>
                <h4 className="guide-title" style={{ color: "#212121e8" }}>주의사항</h4>
            </div> */}
            <div className="challenge-divide" />
            <div className="container">
                <div className="challenge-detail-container" style={{ paddingBottom: "1.4rem" }}>


                    {/* 참여자 목록 */}
                    {permissions.canViewParticipants && participants.length > 0 && (
                        <div className="participants-section">
                            <div style={{
                                fontSize: "1rem",
                                fontWeight: 700,
                                color: "rgba(33, 33, 33, 0.91)",
                                marginBottom: "0.5rem",
                                paddingLeft: "0.5rem"
                            }}>참여자 목록 ({participants.length}명)</div>
                            <div className="participants-grid">
                                {participants.map((participant) => (
                                    <div key={participant.userId} className="participant-card">

                                        {participant.profileImg === null ? (
                                            <div
                                                className="rounded-circle bg-light border d-flex align-items-center justify-content-center"
                                                style={{ width: '4rem', height: '4rem' }}
                                            >
                                                <i className="fa-solid fa-user fs-3 text-muted"></i>
                                            </div>
                                        ) : (

                                            <img
                                                src={`${baseURL}${participant.profileImg}`}
                                                alt={participant.nickname}
                                                className="participant-avatar"
                                            />
                                        )}


                                        <div className="participant-info">
                                            <span className="participant-name">
                                                {participant.nickname}
                                                {participant.isCreator === 'Y' && (
                                                    <span className="creator-badge">👑</span>
                                                )}
                                            </span>
                                            <span className="participant-date">
                                                {formatDate(participant.joinedAt)}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}


                </div>
                {/* <BottomNavigation /> */}

            </div>
            <ChallengeDeleteModal
                open={openDelete}
                onClose={() => setOpenDelete(false)}
                onConfirm={handleDelete}
                loading={deleting}
                title="정말 삭제하시겠습니까?"
                message="해당 챌린지를 삭제하면 복구할 수 없습니다."
            />
        </>
    );
};


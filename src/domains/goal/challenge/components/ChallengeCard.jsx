
import { useNavigate } from "react-router-dom";
import "../css/ChallengeCard.css";
import { getDday } from "../service/GetChallengePeriodRange"; // D-day 계산 유틸

export default function ChallengeCard({ data, isPending }) {

    const navigate = useNavigate();

    // const handleClick = () => {
    //     navigate(`/goal/challenge/detail/${data.id}`);
    // };
    const handleClick = () => {
        // participationId가 있으면 participation detail로, 없으면 challenge detail로
        if (data.participationId) {
            navigate(`/goal/participation/${data.participationId}/detail`);
        } else {
            navigate(`/goal/challenge/detail/${data.id}`);
        }
    };

    const {
        mainImg,
        title,
        startDate,
        endDate,
        challengeStatus,
        hostJoinedStatus,
        participationType,
    } = data;

    return (
        <li className={`challenge-card ${isPending ? "pending" : ""}`} onClick={handleClick}>
            <div className="thumbnail">
                <img src={mainImg} alt="썸네일" />
                <div className="tag-overlay">
                    {participationType === "CREATED" && <span className="tag">리더</span>}
                    {participationType === "PARTICIPATED" && <span className="tag">참여</span>}
                </div>
            </div>

            <div className="card-info">
                <div className="title">{title}</div>
                <div className="dates">
                    {startDate} ~ {endDate}
                </div>
                <div className="dday">시작일 {startDate} {getDday(startDate)}</div>
                {data.hostJoinedStatus === "HOST_NOT_JOINED" && (
                    <span className="badge badge-pending">내가 참가하면 챌린지 시작</span>
                )}
                {/* {hostJoinedStatus === "HOST_NOT_JOINED" && (
          <button className="join-btn">다음 챌린지 참가하기</button>
        )} */}
            </div>
        </li>
    );
}

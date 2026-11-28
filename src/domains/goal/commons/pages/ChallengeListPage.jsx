import { useEffect, useMemo, useRef, useState } from "react";
import usePublicChallenges from "../services/PublicChallenges";
import axios from "axios";
import "../css/ChallengeList.css";
import baseURL from "../../../../commons/util/apiBaseURL";
import { useNavigate } from "react-router-dom";
import TopNavigation from "../../../../commons/components/TopNavigation";
import BottomNavigation from "../../../../commons/components/BottomNavigation";
import { useSelector } from "react-redux";
import useAuthGuard from "../../../exercise/service/authGuard";
import CommonGoalHeader from "../components/CommonGoalHeader";
import FloatingBtnMyChallenge from "../components/FloatingBtnMyChallenge";

const categories = ["전체", "운동", "식습관", "생활", "정서", "취미", "기타"];

export default function ChallengeListPage() {
  const { challenges, setChallenges, loadChallenges /*, hasMore, offset*/ } = usePublicChallenges();
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const navigate = useNavigate();

  useAuthGuard();

  // 첫 로딩 (페이징 안 쓸 거면 offset 무시하고 loadChallenges 한 번만)
  useEffect(() => {
    loadChallenges();
    console.log('[ChallengeListPage] MOUNT');
    return () => console.log('[ChallengeListPage] UNMOUNT');
  }, []);



  // 카테고리 필터
  const filtered = useMemo(() => {
    return selectedCategory === "전체"
      ? challenges
      : challenges.filter((c) => c.category === selectedCategory);
  }, [challenges, selectedCategory]);


  // 페이지 컴포넌트 상단
  const heartInFlightRef = useRef(new Set()); // 진행중 챌린지ID 집합

  const toggleHeart = async (challengeId) => {
    if (heartInFlightRef.current.has(challengeId)) return; // ✅ 중복 클릭 차단
    heartInFlightRef.current.add(challengeId);

    const prev = challenges;
    const next = prev.map(c => {
      if (c.id !== challengeId) return c;
      const liked = c.isLiked === "Y";
      return {
        ...c,
        isLiked: liked ? "N" : "Y",
        heartCount: Math.max(0, (c.heartCount ?? 0) + (liked ? -1 : 1)),
      };
    });
    setChallenges(next);

    try {
      await axios.post(`${baseURL}/goal/challenge/${challengeId}/heart`, {}, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
    } catch (e) {
      console.error("좋아요 실패:", e);
      setChallenges(prev); // 롤백
      alert("좋아요 처리에 실패했습니다.");
    } finally {
      heartInFlightRef.current.delete(challengeId);
    }
  };

  // 하트 토글 (낙관적 업데이트)
  // const toggleHeart = async (challengeId) => {
  //   const prev = challenges;
  //   const next = prev.map((c) => {
  //     if (c.id !== challengeId) return c;
  //     const liked = c.isLiked === "Y";
  //     const newLiked = liked ? "N" : "Y";
  //     const delta = liked ? -1 : 1;
  //     return {
  //       ...c,
  //       isLiked: newLiked,
  //       heartCount: Math.max(0, (c.heartCount ?? 0) + delta),
  //     };
  //   });
  //   setChallenges(next);

  //   try {
  //     await axios.post(`${baseURL}/goal/challenge/${challengeId}/heart`, {}, {
  //       headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  //     });
  //     // 성공 시 그대로 두면 됨
  //   } catch (e) {
  //     // 실패하면 롤백
  //     console.error("좋아요 실패:", e);
  //     setChallenges(prev);
  //     alert("좋아요 처리에 실패했습니다.");
  //   }
  // };

  // 카드 클릭 → 라우팅
  const goDetail = (id) => {
    navigate(`/goal/challenge/detail/${id}`);
  };



  return (
    <>

      <div className="container px-0">
        <CommonGoalHeader title="챌린지 목록" />
      </div>
      <div className="container">        
        <BottomNavigation />
      </div>

      <div className="challenge-grid-container" style={{ paddingBottom: "1.4rem" }}>


        <div className="challenge-category-filter">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-chip ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="challenge-grid-empty">선택한 카테고리에 챌린지가 없어요.</div>
        ) : (
          <div className="challenge-grid">
            {filtered.map((c) => (

              <div
                key={c.id}
                className="challenge-grid-card"
                onClick={() => goDetail(c.id)}
              >
                <div className="challenge-grid-card-image-wrapper">
                  <img src={c.mainImg} alt={c.title} className="challenge-grid-card-image" loading="lazy" />

                  <div className="challenge-grid-participants-badge">
                    <i className="bi bi-people-fill" />
                    <span>{(c.participantCount ?? 0).toLocaleString()}</span>
                  </div>

                  <button
                    type="button"
                    className="challenge-grid-heart-container"
                    aria-label={c.isLiked === "Y" ? "좋아요 취소" : "좋아요"}
                    aria-pressed={c.isLiked === "Y"}
                    onClick={(e) => { e.stopPropagation(); toggleHeart(c.id); }}
                  >
                    <i className={`bi ${c.isLiked === "Y" ? "bi-heart-fill" : "bi-heart"} challenge-grid-heart`} />
                  </button>
                </div>

                <div className="challenge-grid-card-content">
                  <div className="challenge-grid-creator-inline">
                    <img
                      src={c.creatorImg}
                      alt="리더 프로필"
                      className="creator-avatar"
                    />
                    <span className="creator-name">{c.creatorNickname}</span>
                  </div>

                  <div className="challenge-grid-card-title">{c.title}</div>

                  <div className="challenge-grid-card-tags">
                    <span className="tag">{c.category}</span>
                    {c.challengeDays ? <span className="tag">{c.challengeDays}일</span> : null}
                  </div>

                  {/* <div className="challenge-grid-price-row">
                    <span className="final">{c.priceDisplay ?? ((c.feePoint ?? 0) > 0 ? `${c.feePoint.toLocaleString()}P` : "무료")}</span>
                  </div> */}

                  <PriceRow c={c} />
                </div>
              </div>
            ))}
          </div>
        )}
     <FloatingBtnMyChallenge />
        {/* 페이징을 아예 안 쓸 거면 아래 버튼/hasMore 제거하면 됨 */}
        {/* {hasMore && (
        <div className="challenge-grid-more">
          <button className="btn-more" onClick={loadChallenges}>더 보기</button>
        </div>
      )} */}
      </div>
    </>
  );
}

function getStartLabel(dateStr) {
  if (!dateStr) return '';
  // 날짜만 비교(자정 기준)로 오프셋 이슈 최소화
  const toYMD = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const today = toYMD(new Date());
  const start = toYMD(new Date(dateStr));
  const diff = Math.round((start - today) / (1000 * 60 * 60 * 24));

  if (diff > 1) return `${diff}일 남음`;
  if (diff === 1) return '내일 시작';
  if (diff === 0) return '오늘 시작';
  return '진행 중'; // 필요시 숨김으로 바꿔도 됨
}

function PriceRow({ c }) {
  const startChip = getStartLabel(c.startDate); // 남겨둠

  return (
    <div className="total-price-row">
      <span className="total-final">
        {c.priceDisplay ?? ((c.feePoint ?? 0) > 0 ? `${c.feePoint.toLocaleString()}P` : "무료")}
      </span>
      <div className="total-right">
        {/* '진행 중'은 숨기고, 시작 관련 칩만 표시 */}
        {startChip && startChip !== "진행 중" && (
          <span className="total-chip total-start-chip">{startChip}</span>
        )}
      </div>
    </div>
  );
}
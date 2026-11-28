import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/ChallengeMain.css"; // 기존 CSS 재사용하되 클래스명은 challenge-popular-* 사용
import "../css/ChallengePopularSection.css"; // 새로운 CSS 파일로 분리
import BaseUrl from "../../../../commons/util/apiBaseURL"; // 이미지 경로 조합에 사용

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

export default function ChallengePopularSection({
  popularChallenges = [],
  toggleChallengeLike,    // 🔥 추가
  onHeartUpdate          // 🔥 추가
}) {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false, isDown: false });
  const [isDragging, setIsDragging] = useState(false);

  // 기존 드래그 스크롤 함수들은 그대로...
  const onMouseDown = (e) => {
    const el = containerRef.current;
    if (!el) return;
    dragState.current.isDown = true;
    dragState.current.moved = false;
    setIsDragging(false);
    el.classList.add("challenge-main-drag-scroll");
    dragState.current.startX = e.pageX - el.offsetLeft;
    dragState.current.scrollLeft = el.scrollLeft;

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const onMouseMove = (e) => {
    if (!dragState.current.isDown) return;
    const el = containerRef.current;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragState.current.startX);
    if (Math.abs(walk) > 3) {
      dragState.current.moved = true;
      setIsDragging(true);
    }
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const onMouseUp = () => {
    dragState.current.isDown = false;
    const el = containerRef.current;
    if (el) el.classList.remove("challenge-main-drag-scroll");
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
    setTimeout(() => setIsDragging(false), 60);
  };

  const onTouchStart = (e) => {
    const el = containerRef.current;
    if (!el) return;
    dragState.current.isDown = true;
    dragState.current.moved = false;
    dragState.current.startX = e.touches[0].pageX - el.offsetLeft;
    dragState.current.scrollLeft = el.scrollLeft;
  };

  const onTouchMove = (e) => {
    if (!dragState.current.isDown) return;
    const el = containerRef.current;
    const x = e.touches[0].pageX - el.offsetLeft;
    const walk = (x - dragState.current.startX);
    if (Math.abs(walk) > 3) {
      dragState.current.moved = true;
      setIsDragging(true);
    }
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const onTouchEnd = () => {
    dragState.current.isDown = false;
    setTimeout(() => setIsDragging(false), 60);
  };

  const handleCardClick = (id, e) => {
    if (isDragging || dragState.current.moved) return;
    navigate(`/goal/challenge/detail/${id}`);
  };

  // 🔥 수정: 좋아요 처리 함수
  const handleHeartClick = async (e, challengeId) => {
    e.stopPropagation();
    if (isDragging || dragState.current.moved) return;

    try {
      const response = await toggleChallengeLike(challengeId);

      if (response.success) {
        // 🔥 부모 컴포넌트 상태 업데이트
        if (onHeartUpdate) {
          onHeartUpdate(challengeId, response.liked, response.heartCount);
        }
      }
    } catch (error) {
      console.error('좋아요 처리 실패:', error);
      // 여기서 토스트 알림 등으로 사용자에게 알림
    }
  };

  const renderCard = (c) => {
    // 기간 계산
    let challengeDays = null;
    if (c.startDate && c.endDate) {
      const start = new Date(c.startDate);
      const end = new Date(c.endDate);
      const diffTime = Math.abs(end - start);
      challengeDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    } else if (c.challengeDays) {
      challengeDays = c.challengeDays;
    }

    // 태그 배열 생성
    const tags = [
      c.category,
      challengeDays && `${challengeDays}일 동안`
      // `참여 ${c.participantCount ?? 0}명`
    ].filter(Boolean);

    // 🔥 초기 데이터 구조 확인
    console.log('카드 데이터:', {
      id: c.id,
      isLiked: c.isLiked,
      isLikedType: typeof c.isLiked,
      heartCount: c.heartCount,
      liked: c.liked
    });
    return (
      <div
        key={c.id}
        className={`challenge-popular-card ${isDragging ? "dragging" : ""}`}
        onClick={(e) => handleCardClick(c.id, e)}
        style={{
          cursor: isDragging ? "grabbing" : "pointer",
          pointerEvents: isDragging ? "none" : "auto",
        }}
      >
        <div className="challenge-popular-card-image-wrapper">
          <img
            src={c.mainImg}
            alt={c.title}
            className="challenge-popular-card-image"
            draggable={false}
          />
          {/* 참여 인원 배지 (이미지 하단 좌측) */}
          <div className="participants-badge">
            <i className="bi bi-people-fill"></i>
            <span>{c.participantCount ?? 0}명</span>
          </div>

          {/* 🔥 수정: 좋아요 하트 아이콘 */}
          <div className="challenge-heart-container" onClick={(e) => handleHeartClick(e, c.id)}>
            <i className={`bi ${c.isLiked === 'Y' ? 'bi-heart-fill' : 'bi-heart'} challenge-heart`}></i>
            {/* 🔥 추가: 좋아요 개수 표시 */}
            {/* {c.heartCount > 0 && (
              <span className="heart-count">{c.heartCount}</span>
            )} */}
          </div>
        </div>
        <div className="challenge-popular-card-content">
          {/* <div className="challenge-popular-badge px-0 text-start"><span className="challenge-popular-badge hot">인기</span></div> */}
          <div className="challenge-creator-inline">
            <img
              src={`${BaseUrl}${c.creatorImg}`}
              alt="리더프로필"
              className="creator-avatar"
            />
            <span className="creator-name">{c.creatorNickname}</span>
          </div>
          <div className="challenge-popular-card-title">{c.title}</div>
          {/* <div className="challenge-popular-card-subtitle">{c.content}</div> */}

          <div className="challenge-popular-card-tags">
            {tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>

          {/* <div className="challenge-popular-card-price">
            <span className="final">
              {c.priceDisplay || ((c.feePoint ?? 0) > 0 ? `${c.feePoint.toLocaleString()}P` : "무료")}
            </span>
          </div>          
          {getStartLabel(c.startDate) && (
            <div className="challenge-start-label">
              {getStartLabel(c.startDate)}
            </div>
          )} */}

          {/* 가격과 시작라벨을 한 줄에 */}
          <div className="price-row">
            <span className="final">
              {c.priceDisplay || ((c.feePoint ?? 0) > 0 ? `${c.feePoint.toLocaleString()}P` : "무료")}
            </span>

            {getStartLabel(c.startDate) && (
              <span className="start-chip">{getStartLabel(c.startDate)}</span>
            )}
          </div>

        </div>



      </div>
    );
  };

  if (!popularChallenges || popularChallenges.length === 0) {
    return (
      <div className="challenge-popular-container">
        {/* <h2 className="challenge-popular-section-title">인기 챌린지</h2> */}
        <div className="text-muted small">표시할 챌린지가 없어요.</div>
      </div>
    );
  }

  return (
    <div className="challenge-popular-container">
      {/* <h2 className="challenge-popular-section-title">인기 챌린지</h2> */}

      <div
        ref={containerRef}
        className="challenge-popular-card-container"
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {popularChallenges.map(renderCard)}
      </div>
    </div>
  );
}

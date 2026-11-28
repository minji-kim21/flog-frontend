import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import useRestaurantService from "../services/restaurantService";
import BackButton from "../components/BackButton";
import TopNavigation from "../../../commons/components/TopNavigation";
import BottomNavigation from "../../../commons/components/BottomNavigation";

export default function RestaurantReviewPage() {
  const { placeId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initialPlaceName = location.state?.placeName || "";

  const [placeName, setPlaceName] = useState(initialPlaceName);
  const { findRestaurantReviewListByPlaceId } = useRestaurantService();
  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState(0);

  useEffect(() => {
    if (!placeId || placeName) return;

    const loadReviews = async () => {
      try {
        const res = await findRestaurantReviewListByPlaceId(placeId);
        setReviews(res);
        if (res.length > 0) setPlaceName(res[0].placeName || "");
        else setPlaceName("");
        const total = res.reduce((sum, r) => sum + (r.rating ?? 0), 0);
        const avg = res.length > 0 ? total / res.length : 0;
        setAvgRating(avg.toFixed(1));
      } catch (e) {
        console.error("리뷰 목록 조회 실패", e);
        alert("리뷰를 불러오는 데 실패했습니다.");
      }
    };
    loadReviews();
  }, [placeId, placeName, findRestaurantReviewListByPlaceId]);

  useEffect(() => {
    if (placeName && reviews.length === 0) {
      const loadReviews = async () => {
        try {
          const res = await findRestaurantReviewListByPlaceId(placeId);
          setReviews(res);
          const total = res.reduce((sum, r) => sum + (r.rating ?? 0), 0);
          const avg = res.length > 0 ? total / res.length : 0;
          setAvgRating(avg.toFixed(1));
        } catch (e) {
          console.error("리뷰 목록 조회 실패", e);
          alert("리뷰를 불러오는 데 실패했습니다.");
        }
      };
      loadReviews();
    }
  }, [placeName, reviews.length, placeId, findRestaurantReviewListByPlaceId]);

  // 별점 숫자 대신 ⭐ 아이콘 개수만큼 출력하는 함수 (소수점 버림)
  const renderStars = (rating) => {
    const count = Math.floor(rating);
    return "⭐".repeat(count);
  };

  return (
    <div className="container" style={{ minHeight: "100vh" }}>
      <TopNavigation />
      <div className="position-relative mt-4 mb-3">
        <BackButton />
        <h5 className="mt-3" style={{ textAlign: "center" }}>{placeName || "리뷰"}</h5>
      </div>

      <div className="mb-3">
        <strong>⭐ 평균 별점:</strong>{" "}
        {reviews.length === 0 ? "0.0 (리뷰 없음)" : `${avgRating} / 5.0`}
      </div>

      {reviews.length === 0 ? (
        <div className="text-muted">아직 등록된 리뷰가 없습니다.</div>
      ) : (
        <ul className="list-unstyled">
          {reviews.map((r) => (
            <li key={r.id} style={{ padding: "12px 0", borderBottom: "1px solid #ddd" }}>
              <div className="d-flex justify-content-between align-items-center">
                <div>{renderStars(r.rating ?? 0)}</div>
                <small className="text-muted">
                  {r.createdAt ? r.createdAt.split("T")[0] : "날짜 정보 없음"}
                </small>
              </div>
              <div className="mt-2">{r.content}</div>
            </li>
          ))}
        </ul>
      )}

      <BottomNavigation />
    </div>
  );
}

import { useEffect, useState, useMemo, useCallback, useRef } from "react";
import { Map as KakaoMap, MarkerClusterer, MapMarker } from "react-kakao-maps-sdk";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import TopNavigation from "../../../commons/components/TopNavigation";
import BackButton from "../components/BackButton";
import "../css/RestaurantMap.css";
import RestaurantReviewModal from "../components/RestaurantReviewModal";
import useRestaurantService from "../services/restaurantService";
import debounce from "lodash.debounce";
import { useNavigate } from "react-router-dom";
import { kakaoLoader } from "../components/KakaoLoader";
import GroupSelectModal from "../components/GroupSelectModal";

export default function RestaurantMap() {
  const [loaded, setLoaded] = useState(false);
  const [currentPos, setCurrentPos] = useState({ lat: 37.5665, lng: 126.978 });
  const [places, setPlaces] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [myReviewList, setMyReviewList] = useState([]);         // 내 리뷰 전체 리스트
  const [myReview, setMyReview] = useState(null);               // 선택 장소 리뷰 상세
  const [myReviewedPlaceIds, setMyReviewedPlaceIds] = useState(new Set());
  const [isEditMode, setIsEditMode] = useState(false);
  const navigate = useNavigate();
  const [isGroupSelectModalOpen, setIsGroupSelectModalOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showMeetingCreateModal, setShowMeetingCreateModal] = useState(false);
  const [initialPlace, setInitialPlace] = useState(null);

  const {
    insertRestaurantReview,
    updateRestaurantReview,
    deleteRestaurantReview,
    findRestaurantReviewListByUserId
  } = useRestaurantService();

  const psRef = useRef(null);

  useEffect(() => {
    kakaoLoader.load().then(() => {
      setLoaded(true);
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            const newPos = { lat, lng };
            setCurrentPos(newPos);
            searchPlaces(newPos);
          },
          (error) => console.error("위치 정보 가져오기 실패:", error)
        );
      } else {
        alert("이 브라우저는 위치 정보를 지원하지 않습니다.");
      }
    });
  }, []);

  const searchPlaces = useCallback((pos) => {
    if (!psRef.current) return;
    psRef.current.keywordSearch(
      "식당",
      (data, status) => {
        if (status === window.kakao.maps.services.Status.OK) {
          setPlaces(data);
        } else {
          console.error("장소 검색 실패:", status);
        }
      },
      {
        location: new window.kakao.maps.LatLng(pos.lat, pos.lng),
        radius: 3000,
      }
    );
  }, []);

  const debouncedSearch = useMemo(() => debounce(searchPlaces, 500), [searchPlaces]);

  useEffect(() => {
    if (!loaded) return;
    psRef.current = new window.kakao.maps.services.Places();
  }, [loaded]);

  // 내 리뷰 전체 불러오기 + reviewedPlaceIds 세팅
  useEffect(() => {
    const loadMyReviews = async () => {
      try {
        const reviews = await findRestaurantReviewListByUserId();
        setMyReviewList(reviews);
        const ids = new Set(reviews.map(r => String(r.placeId)));
        setMyReviewedPlaceIds(ids);
      } catch (err) {
        console.error("내 리뷰 전체 조회 실패:", err);
      }
    };
    loadMyReviews();
  }, []);

  useEffect(() => {
    if (selectedPlace) {
      const review = myReviewList.find(r => String(r.placeId) === String(selectedPlace.id));
      if (review) {
        setMyReview({
          ...review,
          placeName: review.placeName || selectedPlace.place_name
        });
      } else {
        setMyReview(null);
      }
    } else {
      setMyReview(null);
    }
  }, [selectedPlace, myReviewList]);

  const handleReviewDelete = async (placeId) => {
    try {
      await deleteRestaurantReview(placeId);
      alert("리뷰가 삭제되었습니다.");
      setMyReview(null);
      setMyReviewedPlaceIds((prev) => {
        const copy = new Set(prev);
        copy.delete(String(placeId));
        return copy;
      });
      setMyReviewList((prev) => prev.filter(r => String(r.placeId) !== String(placeId)));
    } catch (e) {
      console.error("삭제 실패:", e);
      alert("삭제 중 오류 발생");
    }
  };

  const MarkerList = useMemo(() =>
    places.map((place) => {
      const reviewed = myReviewedPlaceIds.has(String(place.id));
      return (
        <MapMarker
          key={place.id}
          position={{ lat: Number(place.y), lng: Number(place.x) }}
          onClick={() => setSelectedPlace(place)}
          image={{
            src: reviewed ? "/images/meal/red_marker.png" : "/images/meal/blue_marker.png",
            size: { width: 40, height: 40 },
            options: { offset: { x: 20, y: 40 } },
          }}
        />
      );
    }),
    [places, myReviewedPlaceIds]
  );

  return (
    <div className="container" style={{ height: "100%", overflow: "hidden"}}>
      <TopNavigation />
      <div className="position-relative mt-4 mb-3">
        <BackButton />
        <h5 className="mt-3" style={{ textAlign: "center" }}>내 주변 맛집 찾기</h5>
      </div>
      <div className="row">
        <div className="col">
          <div className="position-relative" style={{ width: "100%", height: "calc(100vh - 180px)" }}>
            {loaded ? (
              <>
                <KakaoMap
                  center={currentPos}
                  style={{ width: "100%", height: "100%" }}
                  level={4}
                  onIdle={(map) => {
                    const center = map.getCenter();
                    const pos = { lat: center.getLat(), lng: center.getLng() };
                    debouncedSearch(pos);
                  }}
                >
                  <MarkerClusterer averageCenter minLevel={7}>
                    {MarkerList}
                  </MarkerClusterer>
                </KakaoMap>

                {/* 오른쪽 위 버튼 */}
                {/* <button
                  className="btn btn-sm border"
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    zIndex: 10,
                    backgroundColor: "white",
                    color: "#000000",
                    borderColor: "#000000", // 또는 '#000', 'black'도 가능
                  }}
                  onClick={() => {
                    alert("맛집랭킹");
                  }}
                >
                  맛집 랭킹
                </button> */}
              </>
            ) : (
              <div>지도를 불러오는 중입니다...</div>
            )}
          </div>
        </div>
      </div>

      {selectedPlace && (
        <div className="m-bottom-sheet">
          <div
            className="bottom-sheet-title"
            style={{ fontWeight: "bold", fontSize: "1.05rem", marginBottom: 4 }}
          >
            {selectedPlace.place_name}
          </div>

          <div className="bottom-sheet-address" style={{ fontSize: "0.9rem", marginBottom: 2 }}>
            {selectedPlace.road_address_name || selectedPlace.address_name}
          </div>

          {selectedPlace.phone && (
            <div className="bottom-sheet-phone" style={{ fontSize: "0.85rem", color: "#666", marginBottom: 4 }}>
              📞 {selectedPlace.phone}
            </div>
          )}

          <div className="bottom-sheet-link" style={{ marginBottom: 8 }}>
            <a
              href="#!"
              onClick={(e) => {
                e.preventDefault();
                navigate(`/meal/review/${selectedPlace.id}`, {
                  state: { placeName: selectedPlace.place_name },
                });
              }}
              style={{
                fontSize: "0.8rem",
                color: "#6c757d",
                textDecoration: "underline",
              }}
            >
              다른 사람들의 리뷰 보기
            </a>
          </div>

          {/* 버튼들: 왼쪽 리뷰/약속, 오른쪽 닫기 */}
          <div className="d-flex justify-content-between align-items-center" style={{ marginTop: 4 }}>
            {/* 왼쪽 리뷰 + 약속 버튼 */}
            <div className="d-flex gap-2">
              {myReview ? (
                <button
                  className="btn btn-sm"
                  style={{ backgroundColor: "#5b8def", color: "#fff" }}
                  onClick={() => {
                    setIsEditMode(true);
                    setShowReviewModal(true);
                  }}
                >
                  👤 내 리뷰
                </button>
              ) : (
                <button
                  className="btn btn-sm"
                  style={{ backgroundColor: "#6fcf97", color: "#fff" }}
                  onClick={() => {
                    setIsEditMode(false);
                    setShowReviewModal(true);
                  }}
                >
                  ✍️ 리뷰 작성
                </button>
              )}

              <button
                className="btn btn-sm"
                style={{ backgroundColor: "#adb5bd", color: "#fff" }}
                onClick={() => {
                  setIsGroupSelectModalOpen(true);
                }}
              >
                📅 약속잡기
              </button>
            </div>

            {/* 오른쪽 닫기 버튼 */}
            <button
              className="btn btn-sm btn-outline-dark"
              style={{ padding: "2px 6px", fontSize: "0.75rem" }}
              onClick={() => setSelectedPlace(null)}
            >
              닫기
            </button>
          </div>
        </div>
      )}


      <BottomNavigation />

      {showReviewModal && selectedPlace && (
        <RestaurantReviewModal
          placeId={Number(selectedPlace.id)}
          mode={isEditMode ? "edit" : "create"}
          initialReview={myReview}
          onClose={() => setShowReviewModal(false)}
          onSubmit={async (review) => {
            try {
              if (isEditMode) {
                await updateRestaurantReview(review);
                alert("리뷰가 수정되었습니다!");
                // 수정된 리뷰를 myReviewList에 업데이트
                setMyReviewList(prev =>
                  prev.map(r => r.placeId === review.placeId ? review : r)
                );
              } else {
                await insertRestaurantReview(review);
                alert("리뷰가 저장되었습니다!");
                setMyReviewList(prev => [...prev, review]);
                setMyReviewedPlaceIds(prev => new Set(prev).add(String(review.placeId)));
              }
              setMyReview(review);
            } catch (err) {
              console.error("리뷰 처리 실패:", err);
              alert("저장 중 오류가 발생했습니다.");
            }
          }}
          onDelete={handleReviewDelete}
        />
      )}

      <GroupSelectModal
        show={isGroupSelectModalOpen}
        onClose={() => setIsGroupSelectModalOpen(false)}
        selectedPlace={selectedPlace}
        onSelect={(group) => {
          setIsGroupSelectModalOpen(false);

          navigate(`/meal/group/${group.id}`, {
            state: {
              initialPlace: selectedPlace,
              showMeetingCreateModal: true,
            },
          });
        }}
      />

    </div>
  );
}

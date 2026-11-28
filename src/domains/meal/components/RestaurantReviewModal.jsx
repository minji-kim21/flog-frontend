// RestaurantReviewModal.jsx
import { useState, useEffect } from "react";
import "../css/modal.css";

export default function RestaurantReviewModal({
  placeId,
  onClose,
  onSubmit,
  onDelete,
  mode = "create",           // 'create' 또는 'edit'
  initialReview = null       // { rating, content }
}) {
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState("");

  useEffect(() => {
    if (mode === "edit" && initialReview) {
      setRating(initialReview.rating ?? 0);
      setContent(initialReview.content ?? "");
    }
  }, [mode, initialReview]);

  const handleSubmit = () => {
    if (!content.trim()) {
      alert("리뷰 내용을 입력해주세요.");
      return;
    }

    const review = {
      placeId,
      rating,
      content: content.trim(),
    };

    onSubmit(review); // 작성 또는 수정
    onClose();
  };

  const handleDelete = async () => {
    if (window.confirm("정말 삭제하시겠습니까?")) {
      await onDelete(placeId); // 삭제 요청
      onClose();
    }
  };

  return (
    <div className="m-modal-overlay">
      <div className="m-modal p-3">
        <h5 className="mb-3">{mode === "edit" ? "✏️ 내 리뷰 수정" : "✍️ 리뷰 작성"}</h5>

        {/* 별점 */}
        <div className="mb-3">
          <label className="form-label">별점</label>
          <select
            className="form-select"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            <option value={0}>선택 안 함</option>
            {[1, 2, 3, 4, 5].map((v) => (
              <option key={v} value={v}>
                {"⭐".repeat(v)} {v}
              </option>
            ))}
          </select>
        </div>

        {/* 내용 */}
        <div className="mb-3">
          <label className="form-label">내용</label>
          <textarea
            className="form-control"
            rows={4}
            placeholder="리뷰를 입력하세요"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        {/* 버튼 */}
        <div className="d-flex justify-content-end gap-2">
            {mode === "edit" ? (
                <>
                <button className="btn btn-success" onClick={handleSubmit}>
                    수정
                </button>
                <button className="btn btn-danger" onClick={handleDelete}>
                    삭제
                </button>
                <button className="btn btn-secondary" onClick={onClose}>
                    취소
                </button>
                </>
            ) : (
                <>
                <button className="btn btn-success" onClick={handleSubmit}>
                    저장
                </button>
                <button className="btn btn-secondary" onClick={onClose}>
                    취소
                </button>
                </>
            )}
            </div>

      </div>
    </div>
  );
}

// ProfileImagePicker.jsx
import { useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import useUserService from "../../../../commons/service/userService";
import { loginAction } from "../../../../redux/authSlice";
import "../css/ChallengeMypage.css";
import BaseUrl from "../../../../commons/util/apiBaseURL";

export default function ProfileImagePicker() {
  const auth = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const { updateUserProfile } = useUserService();
  const fileInputRef = useRef(null);

  const handleImageClick = () => {
    if (auth && fileInputRef.current) fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 기본 검증
    if (file.size > 5 * 1024 * 1024) {
      alert("파일 크기는 5MB 이하로 선택해주세요.");
      return;
    }
    if (!file.type.startsWith("image/")) {
      alert("이미지 파일만 선택 가능합니다.");
      return;
    }

    const formData = new FormData();
    formData.append("imageFile", file);

    try {
      const token = localStorage.getItem("token");
      const res = await updateUserProfile(formData, token);
      if (res?.success) {
        dispatch(loginAction(res.data)); // 스토어 갱신
        alert("프로필 이미지가 업데이트되었습니다.");
      } else {
        alert(res?.message || "프로필 이미지 업데이트에 실패했습니다.");
      }
    } catch (err) {
      console.error(err);
      alert("이미지 업로드에 실패했습니다.");
    } finally {
      // 같은 파일 재선택 허용
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const avatarSrc = auth?.img ? `${BaseUrl}${auth.img}` : null;

  return (
    <div className="d-flex align-items-center gap-3">
      <div onClick={handleImageClick} style={{ cursor: "pointer", position: "relative" }}>
        {avatarSrc ? (
          <img
            src={avatarSrc}
            alt="user profile"
            className="rounded-circle border"
            style={{ width: "4rem", height: "4rem", objectFit: "cover" }}
          />
        ) : (
          <div
            className="rounded-circle bg-light border d-flex align-items-center justify-content-center"
            style={{ width: "4rem", height: "4rem" }}
          >
            <i className="fa-solid fa-user fs-3 text-muted" />
          </div>
        )}

        {/* 카메라 아이콘 오버레이 */}
        {/* <div
          className="position-absolute bottom-0 end-0 rounded-circle d-flex align-items-center justify-content-center"
          style={{backgroundColor:"#26bba5", width: "1.2rem", height: "1.2rem", transform: "translate(25%, 25%)" }}
        >
          <i className="fa-solid fa-camera text-white" style={{ fontSize: "0.6rem" }} />
        </div> */}
      </div>

      <div>
        <div className="home-myInfo-fs-sm">{/* 날짜나 보조 텍스트 필요 시 */}</div>
        <div className="home-myInfo-Title text-muted mb-0">
          <strong className="challenge-username">{auth?.nickname || "Guest"}</strong>
        </div>
      </div>

      {/* 숨겨진 파일 입력 */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
    </div>
  );
}

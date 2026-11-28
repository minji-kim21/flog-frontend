// kakaoLoader.js 또는 utils/kakaoLoader.js 파일 생성
import { Loader } from "@react-kakao-maps-sdk";

export const kakaoLoader = new Loader({
  appkey: import.meta.env.VITE_KAKAO_JS_KEY_HAEMIN, // 환경변수명 맞춤
  libraries: ["services"],
});
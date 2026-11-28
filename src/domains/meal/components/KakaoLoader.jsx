// kakaoLoader.js

import { Loader } from "react-kakao-maps-sdk";

export const kakaoLoader = new Loader({
  appkey: '98c38617e51ffa74c1ddafe42bdc9b82',
  libraries: ["clusterer", "services"],
});

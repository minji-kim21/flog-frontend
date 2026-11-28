// src/utils/kakaoMapLoader.js
export const loadKakaoMapScript = () => {
    return new Promise((resolve, reject) => {
        if (window.kakao && window.kakao.maps) {
            resolve();
            return;
        }

        const kakaoKey = "973c40a4b544cde3e7c1ab24ad58f7e3";

        if (!kakaoKey) {
            reject(new Error('카카오맵 API 키가 설정되지 않았습니다.'));
            return;
        }

        // HTTPS 명시 - 이게 핵심!
        const scriptUrl = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${kakaoKey}&libraries=services&autoload=false`;
        console.log('카카오맵 스크립트 URL:', scriptUrl);

        const script = document.createElement('script');
        script.src = scriptUrl;
        script.async = true;

        script.onload = () => {
            console.log('카카오맵 스크립트 로드 성공');
            window.kakao.maps.load(() => {
                console.log('카카오맵 초기화 완료');
                resolve();
            });
        };

        script.onerror = (error) => {
            console.error('스크립트 로드 에러:', error);
            reject(new Error(`카카오맵 스크립트 로드 실패: ${scriptUrl}`));
        };

        document.head.appendChild(script);
    });
};
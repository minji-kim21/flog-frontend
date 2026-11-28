import { useMemo } from "react";

export default function useExerciseGymService(){

    const searchNearbyGyms = async (latitude, longitude) => {
        return new Promise((resolve, reject) => {
            try {
                if (!window.kakao || !window.kakao.maps || !window.kakao.maps.services) {
                    reject(new Error('카카오맵 서비스가 로드되지 않았습니다.'));
                    return;
                }

                const places = new window.kakao.maps.services.Places();
                const options = {
                    location: new window.kakao.maps.LatLng(latitude, longitude),
                    radius: 2000,
                    sort: window.kakao.maps.services.SortBy.DISTANCE
                };

                places.keywordSearch('헬스장', (result, status) => {
                    if (status === window.kakao.maps.services.Status.OK) {
                        console.log('헬스장 검색 성공:', result);
                        // 카카오 로컬 API와 동일한 형태로 반환
                        resolve({ documents: result });
                    } else {
                        console.error('헬스장 검색 실패:', status);
                        reject(new Error('헬스장 검색에 실패했습니다.'));
                    }
                }, options);

            } catch (error) {
                console.error("헬스장 검색 실패-service:", error);
                reject(error);
            }
        });
    }

    return useMemo(() => ({searchNearbyGyms}), [searchNearbyGyms])
}
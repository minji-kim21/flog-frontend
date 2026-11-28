import { useEffect, useState } from "react";
import usePhotoService from "../../service/photoService";
import useAuthGuard from "../../service/authGuard";
import useExPageService from "../../service/exPageService";
import baseURL from "../../../../commons/util/apiBaseURL";

export default function AllPhotoList ({ searchTerm }){

    const photoService = usePhotoService();
    const {goToDetailPhoto} = useExPageService();
    const [photos, setPhotos] = useState([]);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);

    useAuthGuard();

    // 사진 데이터 로드 함수
    const loadPhotos = async (pageNum = 0, reset = false) => {
        if (loading && !reset) return;
        setLoading(true);
        
        try {
            const res = await photoService.getAllPhotoList(searchTerm, pageNum, 15);
            
            if(res.result && res.result.length > 0){
                if (reset) {
                    setPhotos(res.result);
                } else {
                    setPhotos(prev => [...prev, ...res.result]);
                }
                setHasMore(res.result.length === 15);
            } else {
                if (reset) {
                    setPhotos([]);
                }
                setHasMore(false);
            }
        } catch (error){
            console.error("사진 목록 조회 실패(AllPhotoList.jsx)", error);
            setHasMore(false);
        } finally {
            setLoading(false);
        }
    };

    // 검색어 변경 시 초기화 및 첫 페이지 로드
    useEffect(() => {
        setPage(0);
        setHasMore(true);
        loadPhotos(0, true);
    }, [searchTerm]);

    // 무한스크롤 (간단한 스크롤 이벤트 방식)
    useEffect(() => {
        const handleScroll = () => {
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 1000 && hasMore && !loading) {
                const nextPage = page + 1;
                setPage(nextPage);
                loadPhotos(nextPage, false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [page, hasMore, loading]);

    const handlePhotoClick = (photoId) => {
        goToDetailPhoto(photoId);
    }

    const photoBox = photos.map((photo, idx) => {
        return(
            <div className="col-4 mb-2 px-1" key={idx} onClick={() => handlePhotoClick(photo.id)}>
                <div className="ex-photo-square-wrapper">
                    <img
                        src={`${baseURL}${photo.image}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        className="ex-photo-square-img border"
                    />
                </div>

                {/* 정사각형 비율 */}
                {/* <img
                    src={`http://localhost:8080${photo.image}`}
                    style={{
                        width: '100%',
                        aspectRatio: '1 / 1',
                        objectFit: 'cover'
                    }}
                /> */}

            </div>
        )
    })

    return(
        <div className="container">
            <div className="row">
                {photoBox}
            </div>

            {/* 로딩 표시 */}
            {loading && (
                <div className="text-center py-3">
                    <div className="spinner-border spinner-border-sm" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            )}

            {/* 더 이상 사진이 없을 때 */}
            {!hasMore && photos.length > 0 && (
                <div className="text-center text-muted py-3">
                    <small>모든 사진을 불러왔습니다</small>
                </div>
            )}
        </div>
    )
}
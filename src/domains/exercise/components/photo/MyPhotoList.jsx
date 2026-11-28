import { useEffect, useState } from "react"
import useAuthGuard from "../../service/authGuard";
import usePhotoService from "../../service/photoService";
import useExPageService from "../../service/exPageService";
import AddPlusButton from "../AddPlusButton.jsx";
import baseURL from "../../../../commons/util/apiBaseURL.js";

export default function MyPhotoList (){

    const photoService = usePhotoService();
    const {goToDetailPhoto, goToAddPhoto} = useExPageService();
    const [photos, setPhotos] = useState([]);

    useAuthGuard();

    useEffect(() => {
        const getPhotos = async() => {
            try {
                const res = await photoService.getMyPhotoList();
                if(res.result){
                    setPhotos(res.result);
                } else {
                    setPhotos([]);
                }
            } catch (error){
                console.error("사진 목록 조회 실패(MyPhotoList.jsx)", error);
            }
        }
        getPhotos();
    }, []);

    const handlePhotoClick = (photoId) => {
        goToDetailPhoto(photoId);
    }

    const handleAddButtonClick = () => {
        {goToAddPhoto()}
    };

    const photoBox = photos.map((photo, idx) => {
        return(
            <div className="col-4 mb-2 px-1" key={idx} onClick={() => handlePhotoClick(photo.id)}>
                {/* 기존엔 wrapper 없이 했을때는(square-ime도) 화질안깨졌는데ㅠ 비율맞추니까 깨짐... */}
                <div className="ex-photo-square-wrapper">
                    <img
                        src={`${baseURL}${photo.image}`}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        className="ex-photo-square-img border"
                    />                    
                </div>
            </div>
        )
    })

    return(
        <div className="container">
            <div className="row">
                {photoBox}
            </div>

            <AddPlusButton onClick={handleAddButtonClick} />
        </div>
    )
}
import '../../css/follow/LikePhotoList.css'
import usePhotoService from "../../service/photoService.js";
import {useEffect, useState} from "react";
import useExPageService from "../../service/exPageService.js";
import useAuthGuard from "../../service/authGuard.js";
import baseURL from '../../../../commons/util/apiBaseURL.js';

export default function LikePhotoList(){

    const [photoList, setPhotoList] = useState([]);

    const photoService = usePhotoService();
    const {goToDetailPhoto} = useExPageService();

    useAuthGuard();

    useEffect(() => {
        const photoListBox = async() => {
            try{
                const res = await photoService.likePhotoList();
                if(res.result){
                    setPhotoList(res.result);
                } else {
                    setPhotoList([]);
                }

            } catch (error){
                console.error("photoListBox에러", error);
                setPhotoList([]);
            }

        }
        photoListBox()
    }, []);

    const handlePhotoClick = (photoId) => {
        goToDetailPhoto(photoId);
    }

    const photoBox = photoList.map((photo, idx) => {
        return (
            <div className="col-4 mb-2 px-1" key={idx} onClick={() => handlePhotoClick(photo.id)}>
                <div className="ex-photo-square-wrapper">
                    <img
                        src={`${baseURL}${photo.image}`}
                        style={{width: '100%', height: '100%', objectFit: 'cover'}}
                        className="ex-photo-square-img border"
                    />
                </div>
            </div>


        )
    })

    return(
        <>
            <div className="row mx-1">
                {photoList.length > 0 ? (
                    photoBox
                ): (
                    <div className="ex-follow-empty">
                        <i className="fa-solid fa-image ex-follow-empty-icon"></i>
                        <div className="ex-follow-empty-title">좋아요한 게시물이 없어요</div>
                        <div className="ex-follow-empty-text">
                            마음에 드는 사진에 좋아요를 눌러보세요!
                        </div>
                    </div>
                )}
            </div>

        </>
    )
}
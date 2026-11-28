import { useEffect, useState } from "react"
import usePhotoService from "../../service/photoService";
import "../../css/Photo/DetailPhoto.css"
import ToastURLMessage from "./option/ToastURLMessage.jsx";

export default function DetailPhotoAction({photoInfo, onCommentIconClick, commentCount, onCommentCountUpdate}){
    
    const [likeState, setLikeState] = useState(0);
    const [likeCount, setLikeCount] = useState(0);
    // const [commentCount, setCommentCount] = useState(0);
    const [showToast, setShowToast] = useState(false);

    const photoService = usePhotoService();

    const handleClickLike = async(photoInfo) => {
        try{
            const res = await photoService.clickLike(photoInfo);
            if(res.result){
                if(likeState === 0){
                    setLikeState(1);
                    setLikeCount(prevCount => prevCount + 1);
                } else {
                    setLikeState(0);
                    setLikeCount(prevCount => prevCount - 1);
                }
            } 
        } catch (error){
            console.error("detailPhotoActions.jsx/handleClickLike 에서 발생", error);
        }

    }
    

    const handleCopyUrl = async() => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setShowToast(true);
        } catch (error){
            console.error("URL 복사 실패:", error);
            // fallback 방법
            try {
                const textArea = document.createElement('textarea');
                textArea.value = window.location.href;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                setShowToast(true);
            } catch (fallbackError) {
                console.error("Fallback 복사도 실패:", fallbackError);
            }
        }
    }

    useEffect(() => {
        const getInfoItem = async() => {
            if(photoInfo){
                try{
                    const res = await photoService.getPhotoLikeAndCommentCount(photoInfo);
                    if(res.result.likeCount){
                        setLikeCount(res.result.likeCount);
                    } else {
                        setLikeCount(0);
                    }

                    // if(res.result.commentCount){
                    //     setCommentCount(res.result.commentCount);
                    // } else {
                    //     setCommentCount(0);
                    // }
                    if(commentCount == null && onCommentCountUpdate){
                        const count = res.result.commentCount || 0;
                        onCommentCountUpdate(count);
                    }

                } catch (error){
                    console.error("detailPhotoActions.jsx/getInfoItem 에서 발생", error);
                }
            }
        }
        getInfoItem();
    }, [photoInfo, commentCount])

    useEffect(() => {
        const getLikeInfo = async() => {
            if(photoInfo){
                try{
                    const res = await photoService.checkLike(photoInfo);
                    if(res.result == 1){
                        setLikeState(1);
                    } else {
                        setLikeState(0);
                    }
                } catch (error){
                    console.error("detailPhotoActions.jsx/getLikeInfo 에서 발생", error);
                }
            }
        }
        getLikeInfo();
    }, [photoInfo])

    return(
        <>

            <div className="row">
                <div className="col d-flex align-items-center">
                    <span onClick={() => handleClickLike(photoInfo)}>
                        {likeState == 0 ? (
                            <i className="ri-heart-line ex-detailPhoto-icon-heart"></i>
                        ) : (
                            <i className="ri-heart-fill ex-detailPhoto-icon-heart"></i>
                        )}
                    </span>
                    {likeCount}
                    
                    <i className="ri-chat-3-line ex-detailPhoto-icon ms-2"
                    onClick={onCommentIconClick}></i>
                    <span>{commentCount || 0}</span>
                    <i className="ri-send-plane-fill ex-detailPhoto-icon ms-2" onClick={handleCopyUrl}></i>
                </div>
            </div>

            {/* 부트스트랩버전으로 다시 만들어야 함. */}

            <ToastURLMessage
                message={
                    <>
                        <i className="fa-solid fa-circle-check me-1" style={{color: "#80D028"}}></i>
                        URL이 복사되었습니다!
                    </>
                }
                show={showToast}
                onClose={() => setShowToast(false)}
            />
        </>
    )
}
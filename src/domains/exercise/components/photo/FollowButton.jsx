import { useEffect, useState } from "react";
import useFollowService from "../../service/followService"
import UnfollowModal from "../follow/UnfollowModal";
import '../../css/follow/FollowButton.css'

export default function FollowButton ({
    targetUserId, 
    className = "btn btn-light btn-sm ex-detailPhoto-follow-btn",
    followingText = "팔로잉",
    notFollowingText = "팔로우",
    onFollowChange
}){

    const [isFollowing, setIsFollowing] = useState(false);
    const [showUnfollowModal, setShowUnfollowModal] = useState(false);
    const followService = useFollowService();

    useEffect(() => {
        const checkFollowStatus = async() => {
            try{
                const res = await followService.isFollow(targetUserId);
                setIsFollowing(res.result == 1);
            } catch(error){
                console.error("팔로우 상태 조회 실패(FollowButton.jsx", error);
            }
        };
        if(targetUserId){
            checkFollowStatus();
        }
    }, [targetUserId])

    const handleClickFollow = async () => {
        try{
            if(isFollowing){
                setShowUnfollowModal(true);
                return;
            } 

            await followService.clickFollow(targetUserId);
            setIsFollowing(true);
            
            if(onFollowChange){
                onFollowChange();
            }
        } catch(error){
            console.error("팔로우/언팔로우 실패(FollowButton.jsx)", error);
        }
    }

    const handleUnfollowConfirm = async() => {
        try{
            await followService.clickFollow(targetUserId);
            setIsFollowing(false);
            setShowUnfollowModal(false);

            if(onFollowChange){
                onFollowChange();
            }
        } catch(error){
            console.error("언팔로우 실패(FollowButton.jsx)", error);
        
        }
    }

    const handleUnfollowCancel = () => {
        setShowUnfollowModal(false);

    }

    return(
        <>
            <button 
                className={`${className} ${isFollowing ? 'following-active' : ''}`} 
                onClick={handleClickFollow}
                style={{marginLeft: '0.79rem'}}
            >
                {isFollowing ? followingText : notFollowingText}
            </button>

            {showUnfollowModal && (
                <UnfollowModal onConfirm={handleUnfollowConfirm} onCancel={handleUnfollowCancel} />
            )}
        </>
    )
}
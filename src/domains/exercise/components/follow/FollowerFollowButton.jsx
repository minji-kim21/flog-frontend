import { useEffect, useState } from "react";
import useFollowService from "../../service/followService"

export default function FollowerFollowButton ({
    targetUserId,
    className = "btn btn-light btn-sm",
    followingText = "팔로잉",
    notFollowingText = "맞팔로우",
    onFollowChange
}){

    const [isFollowing, setIsFollowing] = useState(false);
    const followService = useFollowService();

    useEffect(() => {
        const checkFollowStatus = async() => {
            try{
                const res = await followService.isFollow(targetUserId);
                setIsFollowing(res.result == 1);
            } catch(error){
                console.error("팔로우 상태 조회 실패(FollowerFollowButton.jsx)", error);
            }
        };
        if(targetUserId){
            checkFollowStatus();
        }
    }, [targetUserId])

    const handleClickFollow = async () => {
        try{
            if(isFollowing){
                await followService.clickFollow(targetUserId);
            } else {
                await followService.clickFollow(targetUserId);
            }
            setIsFollowing(!isFollowing);
            
            if(onFollowChange){
                onFollowChange();
            }
        } catch(error){
            console.error("팔로우/언팔로우 실패(FollowButton.jsx)", error);
        }
    }

    return(
        <button className={className} onClick={handleClickFollow}>
            {isFollowing ? followingText : notFollowingText}
        </button>
    )
}
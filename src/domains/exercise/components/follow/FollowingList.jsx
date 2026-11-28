import { useEffect, useState } from "react";
import useFollowService from "../../service/followService"
import '../../css/follow/FollowingList.css'
import FollowButton from "../photo/FollowButton";
import UserInfoModal from "./UserInfoModal";
import baseURL from "../../../../commons/util/apiBaseURL";

export default function FollowingList ({ onUpdate }){
    const [followingInfo, setFollowingInfo] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);

    const followService = useFollowService();

    const getFollowingListInfo = async() => {
        try{
            const res = await followService.followingList();
            if(res){
                setFollowingInfo(res.result);
            } else {
                setFollowingInfo(null);
            }
        } catch (error){
            console.error("FollowingList.jsx/getFollowingListInfo 실패:", error);
            setFollowingInfo(null);
        }
    }

    useEffect(() => {
        getFollowingListInfo();
    }, []);

    const handleFollowChange = (userId) => {
        setFollowingInfo(prevInfo => 
            prevInfo ? prevInfo.filter(following => following.id !== userId) : null
        );
        if (onUpdate) {
            onUpdate();
        }
    };

    // 사용자 클릭 시 모달 열기
    const handleUserClick = (userId) => {
        setSelectedUserId(userId);
        setModalOpen(true);
    }

    // 모달 닫기
    const handleModalClose = () => {
        setModalOpen(false);
        setSelectedUserId(null);
    }


    // 맵으로 불러오기
    const renderFollowingList = () => {
        if (!followingInfo || followingInfo.length === 0) {
            return (
                <div className="ex-following-empty">
                    <i className="fa-solid fa-users ex-following-empty-icon"></i>
                    <div className="ex-following-empty-title">팔로잉이 없습니다</div>
                    <div className="ex-following-empty-text">
                        새로운 사람들을 팔로우해보세요!
                    </div>
                </div>
            );
        }

        return (
            <div className="ex-following-list">
                {followingInfo.map((following, index) => (
                    <div key={index} className="ex-following-item justify-content-between w-100">
                    {/* 왼쪽: 프로필 이미지 + 닉네임 */}
                    <div className="d-flex align-items-center flex-grow-1 ex-following-user-clickable" onClick={() => handleUserClick(following.id)}>
                        {following.img ? (
                        <img
                            src={`${baseURL}${following.img}`}
                            alt="follower profile"
                            className="ex-following-profile-image me-3"
                        />
                        ) : (
                        <i className="fa-solid fa-circle-user ex-following-profile-icon me-3"></i>
                        )}
                        <div className="ex-following-info">
                        <h6 className="ex-following-nickname mb-0">{following.nickname}</h6>
                        </div>
                    </div>

                    {/* 오른쪽: 버튼 */}
                    <div className="ex-following-actions">
                        <FollowButton targetUserId={following.id} onFollowChange={() => handleFollowChange(following.id)} />
                    </div>
                    </div>
                ))}
            </div>
        );
    };
    

    return(
        <div className="ex-following-container">
            <div className="container">
                <div className="row">
                    <div className="col">
                        {renderFollowingList()}
                    </div>
                </div>
            </div>

            {/* 사용자 정보 모달 */}
            <UserInfoModal 
                isOpen={modalOpen}
                onClose={handleModalClose}
                userId={selectedUserId}
            />

        </div>
    )
}
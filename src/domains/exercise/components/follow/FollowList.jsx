import { useEffect, useState } from "react";
import useFollowService from "../../service/followService"
import '../../css/follow/FollowList.css'
import FollowButton from "../photo/FollowButton"
import FollowerFollowButton from "./FollowerFollowButton";
import UserInfoModal from "../../components/follow/UserInfoModal";
import baseURL from "../../../../commons/util/apiBaseURL";

export default function FollowList ({ onUpdate }){
    const [followInfo, setFollowInfo] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState(null);

    const followService = useFollowService();

    const getFollowListInfo = async() => {
        try{
            const res = await followService.followList();
            if(res){
                setFollowInfo(res.result);
            } else {
                setFollowInfo(null);
            }
        } catch (error){
            console.error("FollowList.jsx/getFollowListInfo 실패:", error);
            setFollowInfo(null);
        }
    }

    useEffect(() => {
        getFollowListInfo();
    }, []);

    // 사용자 클릭 시 모달 열기
    const handleUserClick = (userId) => {
        setSelectedUserId(userId);
        setModalOpen(true);
    };

    // 모달 닫기
    const handleModalClose = () => {
        setModalOpen(false);
        setSelectedUserId(null);
    };

    // 맵으로 불러오기
    const renderFollowList = () => {
        if (!followInfo || followInfo.length === 0) {
            return (
                <div className="ex-follow-empty">
                    <i className="fa-solid fa-user-group ex-follow-empty-icon"></i>
                    <div className="ex-follow-empty-title">팔로워가 없습니다</div>
                    <div className="ex-follow-empty-text">
                        활동을 늘려서 팔로워를 만들어보세요!
                    </div>
                </div>
            );
        }

        return (
            <div className="ex-follow-list">
                {followInfo.map((follow, index) => (
                    <div key={index} className="ex-follow-item justify-content-between w-100">
                        {/* 왼쪽: 프로필 이미지 + 닉네임 (클릭 가능) */}
                        <div 
                            className="d-flex align-items-center flex-grow-1 ex-follow-user-clickable"
                            onClick={() => handleUserClick(follow.id)}
                        >
                            {follow.img ? (
                                <img
                                    src={`${baseURL}${follow.img}`}
                                    alt="follower profile"
                                    className="ex-follow-profile-image me-3"
                                />
                            ) : (
                                <i className="fa-solid fa-circle-user ex-follow-profile-icon me-3"></i>
                            )}
                            <div className="ex-follow-info">
                                <h6 className="ex-follow-nickname mb-0">{follow.nickname}</h6>
                            </div>
                        </div>

                        {/* 오른쪽: 버튼 */}
                        <div className="ex-follow-actions">
                            <FollowButton 
                                targetUserId={follow.id} 
                                onFollowChange={() => handleFollowChange(follow.id)} 
                            />
                        </div>
                    </div>
                ))}
            </div>
        );
    };
    
    return(
        <div className="ex-follow-container">
            <div className="container">
                <div className="row">
                    <div className="col">
                        {renderFollowList()}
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
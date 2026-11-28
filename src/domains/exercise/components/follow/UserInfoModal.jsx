import { useEffect, useState } from "react";
import FollowButton from "../photo/FollowButton";
import '../../css/follow/UserInfoModal.css';
import useExerciseUserService from "../../service/exerciseUserService";
import baseURL from "../../../../commons/util/apiBaseURL";


export default function UserInfoModal({ isOpen, onClose, userId }) {
    const [userInfo, setUserInfo] = useState(null);
    const [loading, setLoading] = useState(false);
    const [expandedRoutines, setExpandedRoutines] = useState(new Set());
    const [showAllRoutines, setShowAllRoutines] = useState(false);


    const exerciseUserService = useExerciseUserService();


    const getUserInfo = async () => {
        if (!userId) return;
       
        setLoading(true);
        try {
            const res = await exerciseUserService.userInfo(userId);
            setUserInfo(res.result);
            if(res.result === null) {
                setUserInfo(null);
            }


        } catch (error) {
            console.error("사용자 정보 가져오기 실패:", error);
        } finally {
            setLoading(false);
        }
    };

    const toggleRoutineExpand = (routineIndex) => {
        setExpandedRoutines(prev => {
            const newSet = new Set(prev);
            if (newSet.has(routineIndex)) {
                newSet.delete(routineIndex);
            } else {
                newSet.add(routineIndex);
            }
            return newSet;
        });
    };


    useEffect(() => {
        if (isOpen && userId) {
            getUserInfo();
        }
    }, [isOpen, userId]);


    // 모달 외부 클릭 시 닫기
    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };


    if (!isOpen) return null;


    return (
        <div className="ex-userInfoModal-overlay" onClick={handleOverlayClick}>
            <div className="ex-userInfoModal-content">
                <div className="ex-userInfoModal-header">
                    <h5 className="ex-userInfoModal-title">사용자 정보</h5>
                    <button
                        type="button"
                        className="ex-userInfoModal-close"
                        onClick={onClose}
                    >
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </div>


                <div className="ex-userInfoModal-body">
                    {loading ? (
                        <div className="ex-userInfoModal-loading">
                            <i className="fa-solid fa-spinner fa-spin"></i>
                            <p>사용자 정보를 불러오는 중...</p>
                        </div>
                    ) : userInfo ? (
                        <div className="ex-userInfoModal-info-content">
                            {/* 프로필 섹션 */}
                            <div className="ex-userInfoModal-profile-section">
                                {userInfo.userInfo.img ? (
                                    <img
                                        src={`${baseURL}${userInfo.userInfo.img}`}
                                        alt="profile"
                                        className="ex-userInfoModal-profile-image"
                                    />
                                ) : (
                                    <i className="fa-solid fa-circle-user ex-userInfoModal-profile-icon"></i>
                                )}
                                <h4 className="ex-userInfoModal-nickname">{userInfo.userInfo.nickname}</h4>
                                {/* {userInfo.bio && (
                                    <p className="ex-userInfoModal-bio">{userInfo.bio}</p>
                                )} */}
                            </div>

                            {/* 팔로우 버튼 */}
                            <div className="ex-userInfoModal-actions">
                                <FollowButton
                                    targetUserId={userId}
                                    onFollowChange={() => {
                                        // 팔로우 상태 변경 후 필요한 작업
                                        getUserInfo(); // 정보 새로고침
                                    }}
                                />
                            </div>

                            {/* 통계 섹션 */}
                            <div className="ex-userInfoModal-stats-section">
                                <div className="ex-userInfoModal-stat-item">
                                    <span className="ex-userInfoModal-stat-number">
                                        {userInfo.followCount}
                                    </span>
                                    <span className="ex-userInfoModal-stat-label">팔로워</span>
                                </div>
                                <div className="ex-userInfoModal-stat-item">
                                    <span className="ex-userInfoModal-stat-number">{userInfo.followingCount}</span>
                                    <span className="ex-userInfoModal-stat-label">팔로잉</span>
                                </div>
                                <div className="ex-userInfoModal-stat-item">
                                    <span className="ex-userInfoModal-stat-number">{userInfo.photoCount}</span>
                                    <span className="ex-userInfoModal-stat-label">게시물</span>
                                </div>
                            </div>


                            {/* 루틴 정보 섹션 */}
                            <div className="ex-userInfoModal-routine-section">
                                <div className="ex-userInfoModal-routine-header">
                                    <span className="ex-userInfoModal-routine-title">루틴 정보</span>
                                </div>
                                <div className="ex-userInfoModal-routine-list">
                                    {userInfo.routineInfo && userInfo.routineInfo.length > 0 ? (
                                        <>
                                            {(showAllRoutines ? userInfo.routineInfo : userInfo.routineInfo.slice(0, 2)).map((routine, index) => {
                                                // 디버깅용 콘솔 로그 추가
                                                // console.log('routine 데이터:', routine);
                                                const isExpanded = expandedRoutines.has(index);
                                                const displayExercises = isExpanded ? routine.exercises : routine.exercises?.slice(0, 3);
                                                
                                                return (
                                                    <div key={index} className="ex-userInfoModal-routine-item">
                                                        <div className="ex-userInfoModal-routine-header-info">
                                                            <i className="fa-solid fa-calendar-check ex-userInfoModal-routine-item-icon"></i>
                                                            <span className="ex-userInfoModal-routine-name">{routine.routineName}</span>
                                                            <span className="ex-userInfoModal-routine-count">
                                                                {routine.exercises ? routine.exercises.length : 0}개 운동
                                                            </span>
                                                        </div>
                                                        <div className="row">
                                                            <div className="col">
                                                                {routine.exercises && routine.exercises.length > 0 && (
                                                                    <div className="ex-userInfoModal-routine-exercises">
                                                                        {displayExercises.map((exercise, exerciseIndex) => (
                                                                            <div key={exerciseIndex} className="ex-userInfoModal-exercise-item">
                                                                                <span className="ex-userInfoModal-exercise-index">{exerciseIndex+1}</span>
                                                                                <span className="ex-userInfoModal-exercise-name">{exercise.exerciseName}</span>
                                                                                <span className="ex-userInfoModal-exercise-badge">{exercise.sector}</span>
                                                                            </div>
                                                                        ))}
                                                                        {routine.exercises.length > 3 && (
                                                                            <div className="ex-userInfoModal-exercise-more-btn" 
                                                                                 onClick={() => toggleRoutineExpand(index)}>
                                                                                {isExpanded ? 
                                                                                    <span>접기</span> : 
                                                                                    <span>+{routine.exercises.length - 3}개 더 보기</span>
                                                                                }
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                            {userInfo.routineInfo.length > 2 && (
                                                <div className="ex-userInfoModal-routine-show-all-btn" 
                                                     onClick={() => setShowAllRoutines(!showAllRoutines)}>
                                                    {showAllRoutines ? 
                                                        <span>루틴 접기</span> : 
                                                        <span>+{userInfo.routineInfo.length - 2}개 루틴 더 보기</span>
                                                    }
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <div className="ex-userInfoModal-routine-empty">
                                            <i className="fa-solid fa-calendar-xmark ex-userInfoModal-empty-icon"></i>
                                            <p className="ex-userInfoModal-empty-text">등록된 루틴이 없습니다.</p>
                                        </div>
                                    )}
                                </div>
                            </div>


                        </div>
                    ) : (
                        <div className="ex-userInfoModal-error">
                            <p>사용자 정보를 불러올 수 없습니다.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
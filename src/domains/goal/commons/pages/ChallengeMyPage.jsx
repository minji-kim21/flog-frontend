import { useNavigate } from "react-router-dom";
import BottomNavigation from "../../../../commons/components/BottomNavigation";
import TopNavigation from "../../../../commons/components/TopNavigation";
import '../css/ChallengeMyPage.css';
import ProfileImagePicker from "../components/ProfileImagePicker";
import useAuthRedirect from "../services/AuthRedirect";
import useMyChallenge from "../../challenge/service/MyChallenge";
import { useEffect, useRef, useState } from "react";
import usePointService from "../../point/service/PointService";
import CommonGoalHeader from "../components/CommonGoalHeader";
import banner from "../../../../assets/bbb.png";
// import React, { useState, useEffect } from 'react';
import { ArrowLeft, User, Gift, Coins, CreditCard, Database, WalletCards, List, Calendar, Users, Plus, BarChart3, RefreshCw, Heart } from 'lucide-react';
import { useDispatch, useSelector } from "react-redux";
import useUserService from "../../../../commons/service/userService";
import { loginAction } from "../../../../redux/authSlice";
import BaseUrl from "../../../../commons/util/apiBaseURL";

export default function ChallengeMyPage() {
    // useEffect(() => {
    //     window.scrollTo(0, 0);
    // }, []);
    const navigate = useNavigate();

    useAuthRedirect();
    const { getMyChallengeStatusCounts } = useMyChallenge();
    const { getCurrentPoint } = usePointService();

    // 상태별 개수를 위한 state 추가
    const [challengeCounts, setChallengeCounts] = useState({
        upcomingCount: 0,
        ongoingCount: 0,
        completedCount: 0
    });
    const [currentPoint, setCurrentPoint] = useState(0);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getMyChallengeStatusCounts();
                setChallengeCounts(data);
            } catch (err) {
                console.error("챌린지 로딩 실패:", err);
            }
        };
        fetchData();
    }, []);


    useEffect(() => {
        const fetchPoint = async () => {
            try {

                const response = await getCurrentPoint();
                setCurrentPoint(response.balance);

            } catch (err) {
                console.error("포인트 로딩 실패:", err);
            }
        };
        fetchPoint();
    }, []);

    const handleCreateTemplate = () => {
        navigate("/goal/leader/createtemplate/step1");
    };

    const handlePointCharge = () => {
        // navigate("/goal/point/charge");
        navigate("/goal/pointCharge");

    }

    const handleLeaderChallengeClick = () => {
        navigate("/goal/myChallenge");
    };

    const handlePointHistoryClick = () => {
        navigate("/goal/pointHistory");
    };

    const handleTotalChallengeList = () => {
        navigate("/goal/challengeList");
    };

    const handleMyChallenge = () => {
        navigate("/goal/myChallenge");
    };

    const handleStatistics = () => {
        navigate('/goal/statistics');
    };

    const handleRefund = () => {
        navigate("/goal/refund");
    };

    const auth = useSelector((s) => s.auth);
    const dispatch = useDispatch();
    const { updateUserProfile } = useUserService();
    const fileInputRef = useRef(null);

    const handleImageClick = () => {
        if (auth && fileInputRef.current) fileInputRef.current.click();
    };

    const handleFileChange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // 기본 검증
        if (file.size > 5 * 1024 * 1024) {
            alert("파일 크기는 5MB 이하로 선택해주세요.");
            return;
        }
        if (!file.type.startsWith("image/")) {
            alert("이미지 파일만 선택 가능합니다.");
            return;
        }

        const formData = new FormData();
        formData.append("imageFile", file);

        try {
            const token = localStorage.getItem("token");
            const res = await updateUserProfile(formData, token);
            if (res?.success) {
                dispatch(loginAction(res.data)); // 스토어 갱신
                alert("프로필 이미지가 업데이트되었습니다.");
            } else {
                alert(res?.message || "프로필 이미지 업데이트에 실패했습니다.");
            }
        } catch (err) {
            console.error(err);
            alert("이미지 업로드에 실패했습니다.");
        } finally {
            // 같은 파일 재선택 허용
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const avatarSrc = auth?.img ? `${BaseUrl}${auth.img}` : null;
    return (

        <>
            <div className="container px-0">
                <CommonGoalHeader title="나의 포인트" />
            </div>

            <div className="container">
                {/* <TopNavigation /> */}
                {/* <h1>챌린지 마이 페이지</h1> */}
                <div className="challenge-mypage-container">
                    <div className="challenge-profile-section">
                        <div className="challenge-profile-info">
                            {/* <div className="challenge-avatar" /> */}
                            {/* <ProfileImagePicker /> */}
                            <div className="d-flex align-items-center justify-content-between mt-1">
                                <div className="d-flex align-items-center gap-3">
                                    <div onClick={handleImageClick} style={{ cursor: "pointer", position: "relative" }}>


                                        {avatarSrc ? (
                                            <img
                                                src={avatarSrc}
                                                alt="user profile"
                                                className="rounded-circle border"
                                                style={{ width: "4rem", height: "4rem", objectFit: "cover" }}
                                            />
                                        ) : (
                                            <div
                                                className="rounded-circle bg-light border d-flex align-items-center justify-content-center"
                                                style={{ width: "4rem", height: "4rem" }}
                                            >
                                                <i className="fa-solid fa-user fs-3 text-muted" />
                                            </div>
                                        )}

                                    </div>

                                    <div>
                                        <div className="home-myInfo-Title text-muted mb-0">
                                            <strong className="challenge-username fw-bold">{auth?.nickname || "Guest"}</strong>
                                        </div>
                                        {/* ✅ 가로 한 줄로 통계 표시 */}
                                        <div className="d-flex mt-1" style={{ fontSize: "13px" }}>
                                            <div className="text-muted flex-fill text-center border-end pe-2">
                                                누적 환급 <span className="fw-medium">12,500P</span>
                                            </div>
                                            <div className="text-muted flex-fill text-center ps-2">
                                                예치 중 <span className="fw-medium">30,000P</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* 숨겨진 파일 입력 */}
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    style={{ display: "none" }}
                                />
                            </div>

                        </div>

                    </div>
                    <div className="challenge-point-section" onClick={handlePointCharge}>
                        <div className="challenge-point-header">
                            <span className="challenge-point-title">포인트 잔액</span>
                            <span className="challenge-point-status">{currentPoint.toLocaleString()} <span>P</span></span>
                            <button className="challenge-detail-button" style={{ textDecoration: 'none', color: 'inherit' }}>충전하기</button>
                        </div>
                        <p className="challenge-point-info">
                            챌린지 인증 성공 시 포인트를 돌려받아요!
                        </p>
                    </div>

                    <div style={{ fontWeight: 'bold', marginLeft: '0.5rem', color: '#484848' }}>나의 챌린지 현황 </div>
                    <div className="challenge-status-summary" onClick={handleLeaderChallengeClick}>
                        <div className="status-item">
                            <div className="status-label">시작 전</div>
                            <div className="status-count">{challengeCounts.upcomingCount}</div>
                        </div>
                        <div className="status-item">
                            <div className="status-label">진행 중</div>
                            <div className="status-count">{challengeCounts.ongoingCount}</div>
                        </div>
                        <div className="status-item">
                            <div className="status-label">완료</div>
                            <div className="status-count">{challengeCounts.completedCount}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="challenge-main-banner" onClick={handleStatistics} style={{ marginBottom: '0.4rem' }}>
                <img className="img-fluid" src={banner} alt="Challenge Banner" />
            </div>

            {/* 메뉴 섹션 */}
            <div style={{
                borderTop: '1px solid #ddd',
                paddingTop: '1rem',
                margin: '0rem 1rem',
                paddingBottom: "0.4rem"
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div
                        onClick={handleTotalChallengeList}
                        style={{
                            padding: '0.02rem 0rem 0.8rem 1.2rem',
                            borderBottom: '1px solid #f1f1f1',
                            fontWeight: '500',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center'
                        }}
                    >
                        <List style={{ width: '18px', height: '18px', marginRight: '12px', color: '#666' }} />
                        전체 챌린지 보기
                    </div>

                    <div
                        onClick={handleMyChallenge}
                        style={{
                            padding: '0.32rem 0rem 0.8rem 1.2rem',
                            borderBottom: '1px solid #f1f1f1',
                            fontWeight: '500',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center'
                        }}
                    >
                        <Calendar style={{ width: '18px', height: '18px', marginRight: '12px', color: '#666' }} />
                        내가 참여한 챌린지
                    </div>

                    <div
                        onClick={handlePointHistoryClick}
                        style={{
                            padding: '0.32rem 0rem 0.8rem 1.2rem',
                            borderBottom: '1px solid #f1f1f1',
                            fontWeight: '500',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center'
                        }}
                    >
                        <WalletCards style={{ width: '18px', height: '18px', marginRight: '12px', color: '#666' }} />
                        포인트 이용내역
                    </div>

                    <div
                        onClick={handleRefund}
                        style={{
                            padding: '0.32rem 0rem 0.8rem 1.2rem',
                            borderBottom: '1px solid #f1f1f1',
                            fontWeight: '500',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center'
                        }}
                    >
                        <RefreshCw style={{ width: '18px', height: '18px', marginRight: '12px', color: '#666' }} />
                        챌린지 환급내역
                    </div>

                    <div
                        onClick={handleCreateTemplate}
                        style={{
                            padding: '0.32rem 0rem 0.8rem 1.2rem',
                            borderBottom: '1px solid #f1f1f1',
                            fontWeight: '500',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center'
                            // color: '#26bba5'
                        }}
                    >
                        <Plus style={{ width: '18px', height: '18px', marginRight: '12px' }} />
                        챌린지 개설하기
                    </div>

                    {/* <div
                        style={{
                            padding: '0.32rem 0rem 1.2rem 1.2rem',
                            fontWeight: '500',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center'
                        }}
                    >
                        <Heart style={{ width: '18px', height: '18px', marginRight: '12px', color: '#666' }} />
                        내가 관심있는 챌린지
                    </div> */}
                </div>
            </div>

            <BottomNavigation />

        </>
    );
}
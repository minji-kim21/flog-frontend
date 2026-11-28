// 테스트용 더미 데이터 훅 - useMyParticipationMock.js

export default function useMyParticipationMock() {
    
    // 더미 데이터 생성
    const createMockData = () => {
        return {
            ongoing: [
                {
                    id: 1, // participation_id
                    challengeId: 101,
                    challengeTitle: "[1주 도전] 오전에 물 한 잔",
                    challengeCategory: "매일",
                    authMethod: "04:00:00 ~ 11:59:59",
                    mainImg: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=100&h=100&fit=crop",
                    startDate: "2025-08-10",
                    endDate: "2025-08-16",
                    feePoint: 5000,
                    todayAuthCompleted: "N", // 아직 인증 안함
                    completedAuthDays: 5,
                    totalRequiredDays: 7,
                    expectedRefundAmount: 7500, // 5000원 + 상금
                    joinedAt: "2025-08-10T09:00:00"
                },
                {
                    id: 2,
                    challengeId: 102,
                    challengeTitle: "2만보걷기",
                    challengeCategory: "매일",
                    authMethod: "00:00:00 ~ 23:59:59",
                    mainImg: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&h=100&fit=crop",
                    startDate: "2025-08-12",
                    endDate: "2025-08-25",
                    feePoint: 10000,
                    todayAuthCompleted: "Y", // 오늘 이미 인증 완료
                    completedAuthDays: 4,
                    totalRequiredDays: 14,
                    expectedRefundAmount: 12000,
                    joinedAt: "2025-08-12T10:30:00"
                }
            ],
            upcoming: [
                {
                    id: 3,
                    challengeId: 103,
                    challengeTitle: "2만보걷기",
                    challengeCategory: "매일",
                    authMethod: "00:00:00 ~ 23:59:59",
                    mainImg: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop",
                    startDate: "2025-08-16", // 내일 시작
                    endDate: "2025-08-22",
                    feePoint: 1000,
                    todayAuthCompleted: "N",
                    completedAuthDays: 0,
                    totalRequiredDays: 7,
                    expectedRefundAmount: 1000,
                    joinedAt: "2025-08-15T14:20:00"
                }
            ],
            completedAuthCount: 1 // 오늘 완료한 인증 개수
        };
    };

    // 내 참여 챌린지 목록 조회 (더미)
    const getMyParticipations = async () => {
        try {
            // 실제 API 호출처럼 약간의 지연 시간 추가
            await new Promise(resolve => setTimeout(resolve, 800));
            
            const mockData = createMockData();
            console.log("더미 데이터 로딩 완료:", mockData);
            
            return mockData;
        } catch (error) {
            console.error("더미 데이터 로딩 실패:", error);
            throw error;
        }
    };

    // 챌린지 인증하기 (더미)
    const submitAuth = async (participationId, imgFile, content = "") => {
        try {
            console.log("인증 제출 시뮬레이션:", {
                participationId,
                fileName: imgFile.name,
                fileSize: imgFile.size,
                content
            });

            // 실제 업로드처럼 약간의 지연 시간 추가
            await new Promise(resolve => setTimeout(resolve, 1500));

            // 가끔 실패 시뮬레이션 (10% 확률)
            if (Math.random() < 0.1) {
                throw new Error("네트워크 오류로 인증에 실패했습니다. 다시 시도해주세요.");
            }

            // 중복 인증 체크 시뮬레이션
            if (participationId === 2) {
                return {
                    success: false,
                    message: "오늘은 이미 인증하셨습니다."
                };
            }

            // 성공 응답
            return {
                success: true,
                message: "인증이 완료되었습니다!",
                data: {
                    authId: Date.now(),
                    authStats: {
                        totalAuthDays: 7,
                        completedAuthDays: 6,
                        successRate: 86,
                        todayCompleted: true
                    }
                }
            };
        } catch (error) {
            console.error("더미 인증 제출 실패:", error);
            throw error;
        }
    };

    // 인증 히스토리 조회 (더미)
    const getAuthHistory = async (participationId) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            
            const mockHistory = [
                {
                    id: 1,
                    img: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&h=200&fit=crop",
                    content: "오늘도 상쾌한 하루 시작!",
                    checkDate: "2025-08-15",
                    checkedAt: "2025-08-15T07:30:00"
                },
                {
                    id: 2,
                    img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop",
                    content: "아침 물 한 잔 완료 ✅",
                    checkDate: "2025-08-14",
                    checkedAt: "2025-08-14T08:15:00"
                },
                {
                    id: 3,
                    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop",
                    content: "건강한 습관 만들기",
                    checkDate: "2025-08-13",
                    checkedAt: "2025-08-13T06:45:00"
                }
            ];

            return mockHistory;
        } catch (error) {
            console.error("더미 히스토리 로딩 실패:", error);
            throw error;
        }
    };

    // 챌린지 인증 통계 조회 (더미)
    const getChallengeAuthStats = async (participationId) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 300));
            
            const mockStats = {
                totalAuthDays: 7,
                completedAuthDays: participationId === 1 ? 5 : 4,
                successRate: participationId === 1 ? 71 : 57,
                todayCompleted: participationId === 2
            };

            return mockStats;
        } catch (error) {
            console.error("더미 통계 로딩 실패:", error);
            throw error;
        }
    };

    // 챌린지 상세 정보 조회 (더미)
    const getChallengeDetail = async (challengeId) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 400));
            
            const mockChallenges = {
                101: {
                    id: 101,
                    title: "[1주 도전] 오전에 물 한 잔",
                    category: "매일",
                    authMethod: "04:00:00 ~ 11:59:59",
                    content: "건강한 하루를 위해 오전에 물 한 잔 마시기",
                    mainImg: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop",
                    startDate: "2025-08-10",
                    endDate: "2025-08-16",
                    feePoint: 5000,
                    capacity: 20,
                    creatorId: 999
                },
                102: {
                    id: 102,
                    title: "2만보걷기",
                    category: "매일",
                    authMethod: "00:00:00 ~ 23:59:59",
                    content: "매일 2만보 걷기로 건강 챙기기",
                    mainImg: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
                    startDate: "2025-08-12",
                    endDate: "2025-08-25",
                    feePoint: 10000,
                    capacity: 50,
                    creatorId: 888
                },
                103: {
                    id: 103,
                    title: "2만보걷기",
                    category: "매일",
                    authMethod: "00:00:00 ~ 23:59:59",
                    content: "새로운 도전! 매일 2만보 걷기",
                    mainImg: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
                    startDate: "2025-08-16",
                    endDate: "2025-08-22",
                    feePoint: 1000,
                    capacity: 10,
                    creatorId: 777
                }
            };

            const challenge = mockChallenges[challengeId];
            if (!challenge) {
                throw new Error("존재하지 않는 챌린지입니다.");
            }

            return challenge;
        } catch (error) {
            console.error("더미 챌린지 상세 조회 실패:", error);
            throw error;
        }
    };

    // 참여 정보 조회 (더미)
    const getParticipationDetail = async (participationId) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 300));
            
            const mockParticipations = {
                1: {
                    id: 1,
                    userId: 123,
                    challengeId: 101,
                    challengeTitle: "[1주 도전] 오전에 물 한 잔",
                    challengeCategory: "매일",
                    authMethod: "04:00:00 ~ 11:59:59",
                    content: "건강한 하루를 위해 오전에 물 한 잔 마시기",
                    mainImg: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=300&fit=crop",
                    startDate: "2025-08-10",
                    endDate: "2025-08-16",
                    feePoint: 5000,
                    isCanceled: "N",
                    joinedAt: "2025-08-10T09:00:00",
                    capacity: 20,
                    totalParticipants: 15,
                    completedAuthDays: 5,
                    totalRequiredDays: 7
                },
                2: {
                    id: 2,
                    userId: 123,
                    challengeId: 102,
                    challengeTitle: "2만보걷기",
                    challengeCategory: "매일",
                    authMethod: "00:00:00 ~ 23:59:59",
                    content: "매일 2만보 걷기로 건강 챙기기",
                    mainImg: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
                    startDate: "2025-08-12",
                    endDate: "2025-08-25",
                    feePoint: 10000,
                    isCanceled: "N",
                    joinedAt: "2025-08-12T10:30:00",
                    capacity: 50,
                    totalParticipants: 43,
                    completedAuthDays: 4,
                    totalRequiredDays: 14
                },
                3: {
                    id: 3,
                    userId: 123,
                    challengeId: 103,
                    challengeTitle: "2만보걷기",
                    challengeCategory: "매일",
                    authMethod: "00:00:00 ~ 23:59:59",
                    content: "새로운 도전! 매일 2만보 걷기",
                    mainImg: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
                    startDate: "2025-08-16",
                    endDate: "2025-08-22",
                    feePoint: 1000,
                    isCanceled: "N",
                    joinedAt: "2025-08-15T14:20:00",
                    capacity: 10,
                    totalParticipants: 7,
                    completedAuthDays: 0,
                    totalRequiredDays: 7
                }
            };

            const participation = mockParticipations[participationId];
            if (!participation) {
                throw new Error("존재하지 않는 참여 정보입니다.");
            }

            return participation;
        } catch (error) {
            console.error("더미 참여 정보 조회 실패:", error);
            throw error;
        }
    };

    return {
        getMyParticipations,
        submitAuth,
        getAuthHistory,
        getChallengeAuthStats,
        getChallengeDetail,
        getParticipationDetail,
    };
}
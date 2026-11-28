import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { message, Skeleton, Tabs } from "antd";
import useGroupService from "../services/groupService";
import TopNavigation from "../../../commons/components/TopNavigation";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import BackButton from "../components/BackButton";
import RegisterGroupApplicationModal from "../components/RegisterGroupApplicationModal";
import MemberTab from "../components/MemberTab";
import ManageTab from "../components/ManageTab";
import MeetingTab from "../components/MeetingTab";
import '../css/modal.css';

export default function GroupDetailPage() {
  const { groupId } = useParams();
  const location = useLocation();

  // navigate로 받은 상태에서 초기 장소, 모임 생성 모달 열림 여부 받기
  const { initialPlace, showMeetingCreateModal } = location.state || {};

  const {
    findGroupById,
    findGroupMemberListByGroupId,
    isPrivileged,
    findGroupApplicationByGroupId,
    findAllGroupApplicationByGroupId,
  } = useGroupService();

  const [group, setGroup] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [leader, setLeader] = useState(false);
  const [isMember, setIsMember] = useState(false);
  const [groupApplicationId, setGroupApplicationId] = useState();
  const [applications, setApplications] = useState([]);
  const [allApplications, setAllApplications] = useState([]);

  // 탭 기본키: showMeetingCreateModal 이면 "2"(약속 탭), 아니면 "1"(인원 탭)
  const [activeTabKey, setActiveTabKey] = useState(showMeetingCreateModal ? "2" : "1");

  // 모임 생성 모달 열림 상태 별도 관리
  const [showCreateMeetingModal, setShowCreateMeetingModal] = useState(showMeetingCreateModal || false);

  const fetchGroupDetail = async () => {
    setLoading(true);
    try {
      const [
        groupData,
        memberList,
        privilege,
        applicationList,
        allApplicationList,
      ] = await Promise.all([
        findGroupById(groupId),
        findGroupMemberListByGroupId(groupId),
        isPrivileged(groupId),
        findGroupApplicationByGroupId(groupId),
        findAllGroupApplicationByGroupId(groupId),
      ]);

      setGroup(groupData);
      setMembers(memberList);
      setLeader(privilege.leader);
      setIsMember(privilege.member);
      setGroupApplicationId(privilege.id);

      setApplications(
        applicationList
          ? Array.isArray(applicationList)
            ? applicationList
            : [applicationList]
          : []
      );
      setAllApplications(
        allApplicationList
          ? Array.isArray(allApplicationList)
            ? allApplicationList
            : [allApplicationList]
          : []
      );
    } catch (error) {
      console.error(error);
      message.error("그룹 정보를 불러오는 데 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (groupId) {
      fetchGroupDetail();
    }
  }, [groupId]);

  return (
    <>
      <div className="container" style={{ maxWidth: 425, margin: "0 auto" }}>
        <TopNavigation />
        <div className="position-relative mt-4 mb-3">
          <BackButton />
          <h5 className="mt-3 text-center" style={{ fontWeight: "bold" }}>
            {group?.name || "그룹 상세"}
          </h5>
        </div>

        {loading ? (
          <Skeleton active paragraph={{ rows: 5 }} />
        ) : (
          <>
            <div className="text-center mb-4">
              {group?.imageAddress && (
                <img
                  src={group.imageAddress}
                  alt={group.name}
                  style={{
                    width: 90,
                    height: 90,
                    objectFit: "cover",
                    borderRadius: 12,
                    marginBottom: 12,
                    border: "1px solid #eee",
                  }}
                />
              )}
              <p style={{ fontSize: 13, color: "#666", marginBottom: 4 }}>
                {group.description}
              </p>
              <p style={{ fontSize: 12, color: "#aaa" }}>
                생성일: {group.createdAt?.substring(0, 10)}
              </p>
            </div>

            <div style={{ padding: "0 16px" }}>
              <Tabs
                activeKey={activeTabKey}
                onChange={setActiveTabKey}
                centered
                className="custom-tabs"
                items={[
                  {
                    label: "인원",
                    key: "1",
                    children: (
                      <MemberTab
                        members={members}
                        leader={leader}
                        isMember={isMember}
                        groupId={groupId}
                        fetchGroupDetail={fetchGroupDetail}
                        onOpenModal={() => setModalOpen(true)}
                        applications={applications}
                      />
                    ),
                  },
                  {
                    label: "약속",
                    key: "2",
                    children: (
                      <MeetingTab
                        groupId={groupId}
                        leader={leader}
                        isMember={isMember}
                        initialPlace={initialPlace}                   // 초기 장소 전달
                        showCreateModal={showCreateMeetingModal}     // 모달 열림 상태 전달
                        onCloseCreateModal={() => setShowCreateMeetingModal(false)}  // 닫기 콜백
                      />
                    ),
                  },
                  {
                    label: "관리",
                    key: "3",
                    children: (
                      <ManageTab
                        applications={allApplications}
                        fetchGroupDetail={fetchGroupDetail}
                        isLeader={leader}
                        groupId={groupId}
                        groupApplicationId={groupApplicationId}
                        isMember={isMember}
                        groupDetail={group}
                      />
                    ),
                  },
                ]}
              />
            </div>
          </>
        )}

        <BottomNavigation />

        {modalOpen && (
          <RegisterGroupApplicationModal
            groupId={groupId}
            zIndex={1050}
            className="m-modal"
            onClose={() => setModalOpen(false)}
            onSuccess={() => {
              setModalOpen(false);
              fetchGroupDetail();
            }}
          />
        )}
      </div>

      <style>{`
        .custom-tabs .ant-tabs-nav {
          justify-content: center !important;
        }
        .custom-tabs .ant-tabs-tab {
          font-size: 14px;
          font-weight: bold;
          padding: 8px 16px;
        }
      `}</style>
    </>
  );
}

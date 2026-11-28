import { useEffect, useState } from "react";
import { List, Button, Tag, message, Popconfirm, Empty } from "antd";
import useGroupService from "../services/groupService";
import { useNavigate } from "react-router-dom";
import RegisterGroupModal from "./RegisterGroupModal"; // 그룹 생성/수정 모달 재사용

export default function ManageTab({
  applications,
  fetchGroupDetail,
  isLeader,
  groupId,
  groupApplicationId,
  isMember,
  groupDetail, // ✅ 상위 컴포넌트에서 내려주는 그룹 상세 정보
}) {
  const {
    updateGroupApplication,
    deleteGroupMember,
    deleteGroup,
    findUserNameById,
    updateGroup,
  } = useGroupService();
  const navigate = useNavigate();

  const [userNames, setUserNames] = useState({});
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    const fetchUserNames = async () => {
      const uniqueUserIds = [...new Set(applications.map((app) => app.userId))];
      const nameMap = {};

      await Promise.all(
        uniqueUserIds.map(async (userId) => {
          try {
            const res = await findUserNameById(userId);
            nameMap[userId] = res.data;
          } catch (error) {
            console.error(`유저 이름 조회 실패: ${userId}`, error);
            nameMap[userId] = `유저 ${userId}`;
          }
        })
      );

      setUserNames(nameMap);
    };

    fetchUserNames();
  }, [applications]);

  // ✅ 그룹 신청 상태 업데이트
  const handleUpdateStatus = async (id, userId, groupId, newStatus) => {
    try {
      await updateGroupApplication({ id, userId, groupId, status: newStatus });
      message.success(`${newStatus} 처리되었습니다.`);
      fetchGroupDetail();
    } catch (error) {
      console.error(error);
      message.error("처리에 실패했습니다.");
    }
  };

  // ✅ 멤버 탈퇴
  const handleRemoveMember = async (userId) => {
    try {
      if (isLeader) {
        await deleteGroupMember(userId);
      } else {
        await deleteGroupMember(userId);
        navigate(-1);
      }
      message.success("추방 처리되었습니다.");
      fetchGroupDetail();
    } catch (error) {
      console.error(error);
      message.error("추방 처리에 실패했습니다.");
    }
  };

  // ✅ 그룹 해산
  const handleDeleteGroup = async () => {
    try {
      await deleteGroup(groupId);
      message.success("모임이 해산되었습니다.");
      navigate(-1);
    } catch (error) {
      console.error(error);
      message.error("모임 해산에 실패했습니다.");
    }
  };

  // ✅ 그룹 수정
  const handleEditGroup = async (formData) => {
    try {
      formData.append("id", groupId); // 수정 시 groupId 포함
      await updateGroup(formData);
      message.success("그룹이 수정되었습니다.");
      setIsEditModalOpen(false);
      fetchGroupDetail();
    } catch (error) {
      console.error(error);
      message.error("그룹 수정에 실패했습니다.");
    }
  };

  const pendingApplications = applications.filter((app) => app.status === "대기");
  const approvedMembers = applications.filter((app) => app.status === "승인");

  if (!isMember) {
    return (
      <div style={{ padding: 24, textAlign: "center" }}>
        <Empty
          description={
            <>
              비공개 탭입니다.
              <br />
              그룹에 가입하면 확인할 수 있어요.
            </>
          }
        />
      </div>
    );
  }

  return (
    <div style={{ padding: 8 }}>
      {/* 승인 대기 신청 */}
      {isLeader && pendingApplications.length > 0 && (
        <List
          header={<strong>승인 대기 신청</strong>}
          dataSource={pendingApplications}
          renderItem={(item) => (
            <List.Item
              actions={[
                <Button
                  key="approve"
                  type="primary"
                  onClick={() =>
                    handleUpdateStatus(item.id, item.userId, item.groupId, "승인")
                  }
                >
                  ✔
                </Button>,
                <Button
                  key="reject"
                  danger
                  onClick={() =>
                    handleUpdateStatus(item.id, item.userId, item.groupId, "거절")
                  }
                >
                  ✘
                </Button>,
              ]}
            >
              <List.Item.Meta
                title={`닉네임: ${userNames[item.userId] || item.userId}`}
                description={item.message || "신청 메시지 없음"}
              />
              <Tag color="orange">상태: {item.status}</Tag>
            </List.Item>
          )}
        />
      )}

      {/* 현재 참여자 목록 */}
      {isLeader ? (
        <List
          header={<strong>현재 참여자 목록</strong>}
          dataSource={approvedMembers}
          renderItem={(item) => (
            <List.Item
              actions={[
                <Popconfirm
                  title="정말로 이 사용자를 추방시키겠습니까?"
                  onConfirm={() => handleRemoveMember(item.id)}
                  okText="예"
                  cancelText="아니오"
                >
                  <Button danger>추방</Button>
                </Popconfirm>,
              ]}
            >
              <List.Item.Meta title={`${userNames[item.userId] ?? item.userId}`} />
            </List.Item>
          )}
        />
      ) : (
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <Popconfirm
            title="모임에서 탈퇴하시겠습니까?"
            onConfirm={() => handleRemoveMember(groupApplicationId)}
            okText="탈퇴"
            cancelText="취소"
          >
            <Button danger type="primary">
              모임 탈퇴
            </Button>
          </Popconfirm>
        </div>
      )}

      {/* 그룹 수정 & 해산 (리더 전용) */}
      {isLeader && (
        <div style={{ marginTop: 16, textAlign: "center" }}>
          <Button
            type="primary"
            style={{ marginRight: 8 }}
            onClick={() => setIsEditModalOpen(true)}
          >
            그룹 수정
          </Button>
          <Popconfirm
            title="정말로 모임을 해산하시겠습니까? 되돌릴 수 없습니다."
            onConfirm={handleDeleteGroup}
            okText="해산"
            cancelText="취소"
          >
            <Button danger type="primary">
              모임 해산
            </Button>
          </Popconfirm>
        </div>
      )}

      {/* 그룹 수정 모달 */}
      {isLeader && (
        <RegisterGroupModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSubmit={handleEditGroup}
          zIndex={1050}
          className="m-modal"
          initialValues={{
            name: groupDetail?.name,
            description: groupDetail?.description,
            imageUrl: groupDetail?.imageAddress, // 서버에서 내려주는 이미지 필드명 맞춰야 함
          }}
        />
      )}
    </div>
  );
}

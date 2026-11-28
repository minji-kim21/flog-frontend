import { Divider, List, Tag, message } from "antd";
import useGroupService from "../services/groupService";
import '../css/modal.css';

function MemberTab({ members, leader, isMember, groupId, fetchGroupDetail, onOpenModal, applications }) {
  const { deleteGroupMember } = useGroupService();

  // status가 "승인"이 아닌 첫 번째 신청 찾기
  const pendingApplication = Array.isArray(applications)
    ? applications.find(app => app.status !== "승인")
    : null;

  const currentUserId = Number(localStorage.getItem("userId"));

  const handleDelete = async (userId) => {
    if (!window.confirm("정말로 이 멤버를 제거하시겠습니까?")) return;

    try {
      await deleteGroupMember(userId);
      message.success("멤버를 성공적으로 제거했습니다.");
      fetchGroupDetail();
    } catch (err) {
      console.error(err);
      message.error("멤버 제거에 실패했습니다.");
    }
  };

  return (
    <>
      <Divider orientation="left" plain>
        <span style={{ fontSize: 14, fontWeight: "bold" }}>
          👥 참여 멤버 ({members.length}명)
        </span>

        {!isMember && !pendingApplication && (
          <button
            onClick={onOpenModal}
            style={{
              marginLeft: 12,
              padding: "2px 8px",
              fontSize: 12,
              borderRadius: 6,
              border: "1px solid #1890ff",
              backgroundColor: "#fff",
              color: "#1890ff",
              cursor: "pointer",
            }}
          >
            가입 신청 
          </button>
        )}

        {pendingApplication && (
          <Tag color="orange" style={{ marginLeft: 12, fontSize: 12 }}>
            신청 상태: {pendingApplication.status}
          </Tag>
        )}
      </Divider>

      <List
        dataSource={members}
        renderItem={(item) => (
          <List.Item
            style={{
              padding: "12px 8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ fontSize: 15 }}>{item.nickname}</div>
            <div>
              {item.leader && (
                <Tag color="blue" style={{ fontSize: 12, marginRight: 8 }}>
                  리더
                </Tag>
              )}
              {/* {leader && !item.leader && item.userId !== currentUserId && (
                <button
                  onClick={() => handleDelete(item.userId)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "red",
                    cursor: "pointer",
                    fontSize: 16,
                  }}
                >
                  ×
                </button>
              )} */}
            </div>
          </List.Item>
        )}
        style={{
          background: "#fff",
          borderRadius: 8,
          boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
        }}
      />
    </>
  );
}

export default MemberTab;

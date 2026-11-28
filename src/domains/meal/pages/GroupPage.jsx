import { useState, useEffect } from "react";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import TopNavigation from "../../../commons/components/TopNavigation";
import BackButton from "../components/BackButton";
import { Input, List, Tag, Tabs, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import RegisterGroupModal from "../components/RegisterGroupModal";
import useGroupService from "../services/groupService";
import { useNavigate } from "react-router-dom";
import '../css/modal.css';

export default function GroupPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [groups, setGroups] = useState([]);
  const [allGroups, setAllGroups] = useState([]);
  const [myGroupKeyword, setMyGroupKeyword] = useState("");
  const [allGroupKeyword, setAllGroupKeyword] = useState("");
  const { createGroup, findMyGroup, findAllGroup } = useGroupService();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const myData = await findMyGroup();
        myData.sort((a, b) => (b.isLeader === true) - (a.isLeader === true));
        setGroups(myData);

        const allData = await findAllGroup();
        setAllGroups(allData);
      } catch (error) {
        console.error(error);
        message.error("그룹 목록을 불러오는데 실패했습니다.");
      }
    };
    fetchGroups();
  }, []);

  const handleSubmit = async (formData) => {
    try {
      await createGroup(formData);
      message.success("그룹이 성공적으로 생성되었습니다!");
      setModalOpen(false);
      const updatedGroups = await findMyGroup();
      const updatedAllGroups = await findAllGroup();
      updatedGroups.sort((a, b) => (b.isLeader === true) - (a.isLeader === true));
      setGroups(updatedGroups);
      setAllGroups(updatedAllGroups);
    } catch (err) {
      console.error(err);
      message.error("그룹 생성 실패");
    }
  };

  const filteredMyGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(myGroupKeyword.toLowerCase())
  );

  const filteredAllGroups = allGroups.filter((group) =>
    group.name.toLowerCase().includes(allGroupKeyword.toLowerCase())
  );

  const renderGroupItem = (item) => (
    <List.Item
      onClick={() => navigate(`/meal/group/${item.id}`)}
      style={{ cursor: "pointer" }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {item.imageAddress && (
          <img
            src={item.imageAddress}
            alt={item.name}
            style={{
              width: 60,
              height: 60,
              objectFit: "cover",
              borderRadius: 8,
              border: "1px solid #eee",
            }}
          />
        )}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <strong>{item.name}</strong>
            {item.leader && <Tag color="blue">리더</Tag>}
          </div>
          <div style={{ fontSize: 13, color: "#666", marginTop: 4 }}>
            {item.description && item.description.length > 50
              ? item.description.slice(0, 50) + "..."
              : item.description}
          </div>
          <div style={{ fontSize: 12, color: "#aaa", marginTop: 4 }}>
            👥 {item.memberCount ?? 0}명 참여 중
          </div>
        </div>
      </div>
    </List.Item>
  );

  return (
    <>
      <div className="container">
        <TopNavigation />
        <div className="position-relative mt-4 mb-2">
          <BackButton />
          <h5 className="mt-3 mb-4 text-center">그룹 페이지</h5>
        </div>

        {/* 탭 구간 */}
        <Tabs
          defaultActiveKey="myGroups"
          centered
          className="custom-tabs"
          items={[
            {
              key: "myGroups",
              label: "내 모임",
              children: (
                <>
                  <div
                    className="d-flex justify-content-between align-items-center px-1 mt-2 mb-2"
                    style={{ maxWidth: 425, margin: "0 auto" }}
                  >
                    <Input.Search
                      placeholder="내 모임 검색"
                      allowClear
                      size="small"
                      style={{ width: "100%" }}
                      onChange={(e) => setMyGroupKeyword(e.target.value)}
                    />
                  </div>
                  <List
                    dataSource={[...filteredMyGroups, { isAddButton: true }]}
                    renderItem={(item) =>
                      item.isAddButton ? (
                        <List.Item onClick={() => setModalOpen(true)} style={{ cursor: "pointer" }}>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 12,
                              color: "#999",
                            }}
                          >
                            <div
                              style={{
                                width: 60,
                                height: 60,
                                borderRadius: 8,
                                border: "1px dashed #ccc",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: 24,
                                background: "#fafafa",
                              }}
                            >
                              <PlusOutlined />
                            </div>
                            <div style={{ fontWeight: "bold" }}>새 그룹 만들기</div>
                          </div>
                        </List.Item>
                      ) : (
                        renderGroupItem(item)
                      )
                    }
                  />
                </>
              ),
            },
            {
              key: "allGroups",
              label: "전체 모임",
              children: (
                <>
                  <div
                    className="d-flex justify-content-between align-items-center px-1 mt-2 mb-2"
                    style={{ maxWidth: 425, margin: "0 auto" }}
                  >
                    <Input.Search
                      placeholder="전체 모임 검색"
                      allowClear
                      size="small"
                      style={{ width: "100%" }}
                      onChange={(e) => setAllGroupKeyword(e.target.value)}
                    />
                  </div>
                  <List dataSource={filteredAllGroups} renderItem={renderGroupItem} />
                </>
              ),
            },
          ]}
        />

        <BottomNavigation />
      </div>

      <RegisterGroupModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        className="m-modal"
      />

      {/* 탭 스타일 */}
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

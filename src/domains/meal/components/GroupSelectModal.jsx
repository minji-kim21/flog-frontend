import { useEffect, useState } from "react";
import { Modal, List, Button, Typography, Spin } from "antd";
import { useNavigate } from "react-router-dom";
import useGroupService from "../services/groupService";
import '../css/modal.css';

export default function GroupSelectModal({ show, onClose, onSelect, selectedPlace }) {
  const [loading, setLoading] = useState(false);
  const [groups, setGroups] = useState([]);
  const navigate = useNavigate();

  const fetchGroups = async () => {
    setLoading(true);
    try {
      const res = await useGroupService().findMyGroup();
      setGroups(res);
    } catch (err) {
      console.error("그룹 목록 불러오기 실패", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (show) {
      fetchGroups();
    }
  }, [show]);

  const handleSelect = (group) => {
    onSelect && onSelect(group);
    onClose();
  };

  return (
    <Modal
      title="모임 선택"
      open={show}
      onCancel={onClose}
      footer={null}
      centered
      zIndex={1050}
      className="m-modal"
    >
      {loading ? (
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <Spin />
        </div>
      ) : groups.length === 0 ? (
        <Typography.Text type="secondary">가입된 모임이 없습니다.</Typography.Text>
      ) : (
        <List
          dataSource={groups}
          renderItem={(group) => (
            <List.Item
              key={group.id}
              style={{ cursor: "pointer" }}
              onClick={() => handleSelect(group)}
            >
              <List.Item.Meta
                title={group.name}
                description={
                  group.description
                    ? group.description.length > 50
                      ? group.description.slice(0, 50) + "..."
                      : group.description
                    : "설명이 없습니다."
                }
              />
              <Button type="link">선택</Button>
            </List.Item>
          )}
        />
      )}
    </Modal>
  );
}

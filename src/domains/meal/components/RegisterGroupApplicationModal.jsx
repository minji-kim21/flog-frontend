import { Modal, Input, message } from "antd";
import { useState } from "react";
import useGroupService from "../services/groupService";
import '../css/modal.css';

export default function RegisterGroupApplicationModal({ groupId, onClose, onSuccess }) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const { insertGroupApplication } = useGroupService();

  const handleSubmit = async () => {
    if (!content.trim()) {
      message.warning("가입 신청 내용을 입력해주세요.");
      return;
    }

    try {
      setLoading(true);
      await insertGroupApplication({ groupId, message: content });
      message.success("가입 신청이 완료되었습니다.");
      onSuccess?.();
    } catch (err) {
      console.error(err);
      message.error("가입 신청에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open
      title="그룹 가입 신청"
      okText="신청"
      cancelText="취소"
      onCancel={onClose}
      zIndex={1050}
      onOk={handleSubmit}
      confirmLoading={loading}
      className="m-modal"
      centered
    >
      <p style={{ marginBottom: 8, fontSize: 13 }}>가입 신청 내용을 입력하세요:</p>
      <Input.TextArea
        rows={4}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="가입 사유 또는 소개글을 입력해주세요"
      />
    </Modal>
  );
}

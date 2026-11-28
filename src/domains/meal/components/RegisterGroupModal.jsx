import { Modal, Form, Input, Button, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import '../css/modal.css';

export default function RegisterGroupModal({ isOpen, onClose, onSubmit, initialValues }) {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);

  // ✅ 모달 열릴 때 초기값 세팅
  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        name: initialValues.name,
        description: initialValues.description,
      });

      if (initialValues.imageUrl) {
        setFileList([
          {
            uid: "-1",
            name: "기존 이미지",
            status: "done",
            url: initialValues.imageUrl, // 서버에서 내려주는 이미지 경로
          },
        ]);
      }
    }
  }, [initialValues, form]);

  const handleOk = () => {
    form.validateFields()
      .then((values) => {
        const formData = new FormData();
        formData.append("name", values.name);
        formData.append("description", values.description || "");

        if (fileList.length > 0) {
          if (fileList[0].originFileObj) {
            // 새로 업로드한 파일
            formData.append("image", fileList[0].originFileObj);
          } else {
            // 기존 이미지를 그대로 유지 → 백엔드에서 null 처리 방지
            formData.append("imageUrl", fileList[0].url);
          }
        }

        onSubmit(formData);
        form.resetFields();
        setFileList([]);
        onClose();
      })
      .catch((info) => {
        console.log("Validation Failed:", info);
      });
  };

  const handleCancel = () => {
    form.resetFields();
    setFileList([]);
    onClose();
  };

  return (
    <Modal
      title={initialValues ? "그룹 수정" : "그룹 만들기"}
      open={isOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      zIndex={1050}
      okText={initialValues ? "수정" : "생성"}
      cancelText="닫기"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="그룹 이름"
          name="name"
          rules={[{ required: true, message: "그룹 이름을 입력하세요" }]}
        >
          <Input placeholder="예: 맛집 탐방 모임" />
        </Form.Item>

        <Form.Item label="설명" name="description">
          <Input.TextArea rows={4} placeholder="그룹에 대한 간단한 설명" />
        </Form.Item>

        <Form.Item label="대표 이미지 (선택)">
          <Upload
            beforeUpload={() => false} // 자동 업로드 방지
            fileList={fileList}
            onChange={({ fileList }) => setFileList(fileList)}
            maxCount={1}
            accept="image/*"
            listType="picture"
          >
            <Button icon={<UploadOutlined />}>이미지 선택</Button>
          </Upload>
        </Form.Item>
      </Form>
    </Modal>
  );
}

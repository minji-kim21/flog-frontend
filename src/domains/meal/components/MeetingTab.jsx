import { useEffect, useState } from "react";
import {
  Button,
  Typography,
  Empty,
  Modal,
  Card,
  Space,
  message,
  Input,
  List,
  Form,
  DatePicker,
  InputNumber,
  Upload,
} from "antd";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import useGroupService from "../services/groupService";
import dayjs from "dayjs";
import axios from "axios";
import { kakaoLoader } from "./KakaoLoader";
import baseURL from "../../../commons/util/apiBaseURL";
import { useNavigate } from "react-router-dom";
import "../css/modal.css";

const { Title, Text } = Typography;

export default function MeetingTab({ groupId, leader, isMember, initialPlace }) {
  const {
    findMeetingsByGroupId,
    insertMeeting,
    insertMeetingRequest,
    deleteMeetingRequest,
    deleteMeetingById,
    findMeetingRequestByMeetingId,
  } = useGroupService();

  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // 새 약속 생성
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false); // 약속 상세
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [requestedMap, setRequestedMap] = useState({});
  const [newMeeting, setNewMeeting] = useState({
    time: null,
    location: "",
    placeId: 0,
    content: "",
    imageFile: null,
    capacity: 0,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [form] = Form.useForm();
  const [kakaoLoaded, setKakaoLoaded] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    if (groupId) loadMeetings();

    if (initialPlace) {
      setNewMeeting((prev) => ({
        ...prev,
        location: initialPlace.place_name,
        placeId: initialPlace.id,
      }));
      form.setFieldsValue({ location: initialPlace.place_name });
      setIsModalOpen(true);
    }

    kakaoLoader
      .load()
      .then(() => setKakaoLoaded(true))
      .catch(() => message.error("카카오맵 로드 실패"));
  }, [groupId, initialPlace]);

  async function loadMeetings() {
    setLoading(true);
    try {
      const result = await findMeetingsByGroupId(groupId);
      const meetingsArray = Array.isArray(result) ? result : result.data || [];
      setMeetings(meetingsArray);

      // 신청 여부 + meetingRequestId + groupMemberId
      const requestChecks = await Promise.all(
        meetingsArray.map(async (meeting) => {
          let requested = false;
          let meetingRequestId = null;
          let groupMemberId = null;
          let currentCount = 0;

          try {
            const res = await findMeetingRequestByMeetingId(meeting.id);
            requested = true;
            meetingRequestId = res.data.id;
            groupMemberId = res.data.groupMemberId;
          } catch {
            try {
              const res = await axios.get(`${baseURL}/meal/group/findGroupMemberIdByMeetingId`, {
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
                params: { meetingId: meeting.id },
              });
              groupMemberId = res.data.groupMemberId;
            } catch (e2) {
              console.error("groupMemberId 조회 실패", e2);
            }
          }

          try {
            const res = await axios.get(`${baseURL}/meal/group/findMeetingRequestNumberById`, {
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              params: { meetingId: meeting.id },
            });
            currentCount = res.data;
          } catch (e) {
            console.error("신청 인원 수 조회 실패", e);
          }

          return {
            id: meeting.id,
            meetingRequestId,
            requested,
            groupMemberId,
            currentCount,
          };
        })
      );

      const map = {};
      requestChecks.forEach(({ id, meetingRequestId, requested, groupMemberId, currentCount }) => {
        map[id] = { meetingRequestId, requested, groupMemberId, currentCount };
      });
      setRequestedMap(map);
    } catch (e) {
      message.error("약속 목록을 불러오는 데 실패했습니다.");
    } finally {
      setLoading(false);
    }
  }

  const searchPlaces = () => {
    if (!kakaoLoaded || !window.kakao) {
      message.error("카카오 맵이 로드되지 않았습니다.");
      return;
    }
    if (!searchQuery) {
      setSearchResults([]);
      return;
    }

    const ps = new window.kakao.maps.services.Places();
    ps.keywordSearch(searchQuery, (data, status) => {
      if (status === window.kakao.maps.services.Status.OK) {
        setSearchResults(data);
      } else {
        setSearchResults([]);
        if (status !== window.kakao.maps.services.Status.ZERO_RESULT) {
          message.error("장소 검색에 실패했습니다.");
        }
      }
    });
  };

  const handlePlaceSelect = (place) => {
    setNewMeeting((prev) => ({
      ...prev,
      location: place.place_name,
      placeId: place.id,
    }));
    setSearchResults([]);
    setSearchQuery("");
    form.setFieldsValue({ location: place.place_name });
  };

  const handleImageChange = (info) => {
    const fileList = info.fileList;
    const file = fileList[0]?.originFileObj || null;
    setNewMeeting((prev) => ({ ...prev, imageFile: file }));
  };

  const handleSubmit = async (values) => {
    if (!newMeeting.location || !newMeeting.placeId) {
      message.warning("장소를 반드시 선택해주세요.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("time", values.time.format("YYYY-MM-DD HH:mm:ss"));
      formData.append("location", newMeeting.location);
      formData.append("placeId", newMeeting.placeId);
      formData.append("capacity", values.capacity);
      formData.append("content", values.content);
      formData.append("groupId", groupId);
      if (newMeeting.imageFile) {
        formData.append("image", newMeeting.imageFile);
      }

      await insertMeeting(formData);
      message.success("약속이 생성되었습니다.");
      setIsModalOpen(false);
      setNewMeeting({ time: null, location: "", placeId: 0, content: "", imageFile: null, capacity: 0 });
      form.resetFields();
      loadMeetings();
    } catch (e) {
      console.error(e);
      message.error("약속 생성에 실패했습니다.");
    }
  };

  const handleApply = async (meetingId) => {
    try {
      const groupMemberId = requestedMap[meetingId]?.groupMemberId;
      await insertMeetingRequest({ meetingId, groupMemberId });
      message.success("신청이 완료되었습니다.");
      loadMeetings();
    } catch {
      message.error("신청에 실패했습니다.");
    }
  };

  const handleCancel = async (meetingId) => {
    try {
      const meetingRequestId = requestedMap[meetingId]?.meetingRequestId;
      if (!meetingRequestId) {
        message.error("취소할 신청 요청 ID가 없습니다.");
        return;
      }
      await deleteMeetingRequest(meetingRequestId);
      message.success("신청을 취소했습니다.");
      loadMeetings();
    } catch {
      message.error("취소에 실패했습니다.");
    }
  };

  const handleDelete = async (meetingId) => {
    Modal.confirm({
      title: "약속 삭제",
      content: "정말 이 약속을 삭제하시겠습니까?",
      okText: "삭제",
      okType: "danger",
      cancelText: "취소",
      onOk: async () => {
        try {
          await deleteMeetingById(meetingId);
          message.success("약속이 삭제되었습니다.");
          loadMeetings();
        } catch {
          message.error("삭제에 실패했습니다.");
        }
      },
    });
  };

  function getRemainingTime(meetingTimeStr) {
    const now = dayjs();
    const meetingTime = dayjs(meetingTimeStr);
    const diffMinutes = meetingTime.diff(now, "minute");

    if (diffMinutes <= 0) return "시간 종료";

    const days = Math.floor(diffMinutes / 1440);
    const hours = Math.floor((diffMinutes % 1440) / 60);
    const minutes = diffMinutes % 60;

    return [
      days > 0 ? `${days}일` : "",
      hours > 0 ? `${hours}시간` : "",
      minutes > 0 ? `${minutes}분` : "",
    ]
      .filter(Boolean)
      .join(" ") + " 남음";
  }

  if (!isMember) {
    return (
      <div style={{ padding: 24, textAlign: "center" }}>
        <Empty
          description={
            <>
              비공개 약속입니다.
              <br />
              그룹에 가입하면 확인할 수 있어요.
            </>
          }
        />
      </div>
    );
  }

  return (
    <>
      {kakaoLoaded ? (
        <div style={{ padding: 4 }}>
          <Space
            style={{ width: "100%", justifyContent: "space-between", marginBottom: 16 }}
            align="center"
          >
            <Title level={4} style={{ margin: 0 }}>
              모임 약속
            </Title>
            <Button
              type="default"
              shape="circle"
              icon={<PlusOutlined />}
              size="large"
              onClick={() => setIsModalOpen(true)}
              style={{ backgroundColor: "#f0f0f0", border: "none" }}
              title="약속 생성"
            />
          </Space>

          {meetings.length === 0 && !loading ? (
            <Empty description="아직 등록된 약속이 없습니다." />
          ) : (
            meetings.map((meeting) => (
              <Card
                key={meeting.id}
                size="small"
                style={{ marginBottom: 12, width: "100%", maxWidth: 425, cursor: "pointer" }}
                onClick={() => {
                  setSelectedMeeting(meeting);
                  setIsDetailModalOpen(true);
                }}
              >
                <Text strong style={{ fontSize: 13 }}>
                  {dayjs(meeting.time).format("YYYY.MM.DD HH:mm")}{" "}
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    ({getRemainingTime(meeting.time)})
                  </Text>
                </Text>
                <div style={{ display: "flex", marginTop: 8 }}>
                  {meeting.imageAddress ? (
                    <img
                      src={meeting.imageAddress}
                      alt="모임 이미지"
                      style={{ width: 100, height: 80, objectFit: "cover", borderRadius: 4, flexShrink: 0 }}
                    />
                  ) : (
                    <div
                      style={{
                        width: 100,
                        height: 80,
                        backgroundColor: "#f0f0f0",
                        borderRadius: 4,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        color: "#aaa",
                        fontSize: 12,
                        flexShrink: 0,
                      }}
                    >
                      이미지 없음
                    </div>
                  )}
                  <div style={{ flex: 1, marginLeft: 12 }}>
                    <div style={{ fontSize: 13, fontWeight: "bold" }}>{meeting.location}</div>
                    <div style={{ fontSize: 13 }}>
                      {meeting.content.length > 40
                        ? `${meeting.content.slice(0, 40)}...`
                        : meeting.content}
                    </div>
                    <div style={{ fontSize: 13 }}>
                      👥 {requestedMap[meeting.id]?.currentCount ?? 0} / {meeting.capacity} 명{" "}
                      {requestedMap[meeting.id]?.currentCount >= meeting.capacity && <Text type="danger">(마감)</Text>}
                    </div>
                  </div>
                </div>
              </Card>
            ))
          )}

          {/* 약속 생성 모달 */}
          <Modal title="약속 생성" open={isModalOpen} onCancel={() => setIsModalOpen(false)} footer={null} centered zIndex={1050} className="m-modal" destroyOnHidden>
            <Form form={form} layout="vertical" onFinish={handleSubmit} initialValues={{ capacity: 1 }}>
              {/* 시간, 장소 검색, 내용, 이미지 등 입력 */}
              <Form.Item label="시간" name="time" rules={[{ required: true, message: "시간을 선택해주세요." }]}>
                <DatePicker
                  showTime
                  style={{ width: "100%" }}
                  format="YYYY-MM-DD HH:mm"
                  disabledDate={(current) => current && current < dayjs().startOf("day")}
                />
              </Form.Item>

              <Form.Item label="장소 검색" style={{ marginBottom: 0 }}>
                <Input.Search
                  placeholder="장소 이름 검색"
                  enterButton="검색"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onSearch={searchPlaces}
                  allowClear
                />
              </Form.Item>

              {searchResults.length > 0 && (
                <List
                  bordered
                  size="small"
                  style={{ maxHeight: 200, overflowY: "auto", marginBottom: 8 }}
                  dataSource={searchResults}
                  renderItem={(item) => (
                    <List.Item key={item.id} onClick={() => handlePlaceSelect(item)} style={{ cursor: "pointer" }}>
                      {item.place_name} — {item.address_name}
                    </List.Item>
                  )}
                />
              )}

              <Form.Item label="선택된 위치" name="location" rules={[{ required: true, message: "장소를 선택해주세요." }]}>
                <Input readOnly value={newMeeting.location || ""} />
              </Form.Item>

              <Form.Item label="정원" name="capacity" rules={[{ required: true, message: "정원을 입력해주세요." }]}>
                <InputNumber min={1} style={{ width: "100%" }} />
              </Form.Item>

              <Form.Item label="내용" name="content" rules={[{ required: true, message: "내용을 입력해주세요." }]}>
                <Input.TextArea rows={3} />
              </Form.Item>

              <Form.Item label="이미지" name="image" valuePropName="fileList" getValueFromEvent={(e) => e && e.fileList}>
                <Upload maxCount={1} beforeUpload={() => false} onChange={handleImageChange} onRemove={() => setNewMeeting((prev) => ({ ...prev, imageFile: null }))} accept="image/*" listType="picture">
                  <Button icon={<UploadOutlined />}>이미지 선택</Button>
                </Upload>
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" block>
                  등록
                </Button>
              </Form.Item>
            </Form>
          </Modal>

          {/* 약속 상세 모달 */}
          <Modal 
            title="약속 상세" 
            open={isDetailModalOpen} 
            onCancel={() => setIsDetailModalOpen(false)} 
            footer={null}
            zIndex={1050}
            className="m-modal"
            centered
          >
            {selectedMeeting && (
              <>
                <p>
                  <strong>시간:</strong> {dayjs(selectedMeeting.time).format("YYYY.MM.DD HH:mm")}
                </p>
                <p>
                  <strong>장소:</strong> {selectedMeeting.location}
                </p>
                <p>
                  <strong>내용:</strong> {selectedMeeting.content}
                </p>
                <p>
                  <strong>정원:</strong> {selectedMeeting.capacity}명
                </p>
                {selectedMeeting.imageAddress && (
                  <img src={selectedMeeting.imageAddress} alt="모임 이미지" style={{ width: "100%", borderRadius: 8, marginTop: 8 }} />
                )}
                <div style={{ marginTop: 16, textAlign: "right" }}>
                  {requestedMap[selectedMeeting.id]?.requested ? (
                    <Button danger onClick={() => handleCancel(selectedMeeting.id)}>
                      신청 취소
                    </Button>
                  ) : (
                    <Button
                      type="primary"
                      onClick={() => handleApply(selectedMeeting.id)}
                      disabled={requestedMap[selectedMeeting.id]?.currentCount >= selectedMeeting.capacity} // 정원 차면 비활성화
                    >
                      {requestedMap[selectedMeeting.id]?.currentCount >= selectedMeeting.capacity ? "마감" : "신청하기"}
                    </Button>
                  )}
                </div>
              </>
            )}
          </Modal>
        </div>
      ) : (
        <div>카카오맵을 로드 중입니다...</div>
      )}
    </>
  );
}

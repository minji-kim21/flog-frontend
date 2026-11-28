import axios from "axios";
import baseURL from "../../../commons/util/apiBaseURL";

export default function useGroupService() {
    const API_BASE = `${baseURL}/meal/group`;
    const token = localStorage.getItem("token");
    const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
    };

    const createGroup = async (formData) => {
    await axios.post(`${API_BASE}/createGroup`, formData, {
        headers: {
        ...headers,
        "Content-Type": "multipart/form-data",
        },
    });
    };

    const updateGroup = async (formData) => {
    await axios.put(`${API_BASE}/updateGroup`, formData, {
        headers: {
        ...headers,
        "Content-Type": "multipart/form-data",
        },
    });
    };

    const findMyGroup = async () => {
    const response = await axios.get(`${API_BASE}/findMyGroup`, { headers });
    return response.data;
    };

    const findAllGroup = async () => {
    const response = await axios.get(`${API_BASE}/findAllGroup`, { headers });
    return response.data;
    };

    const findGroupById = async (groupId) => {
    const response = await axios.get(`${API_BASE}/findGroupById`, {
        headers,
        params: { id: groupId },
    });
    return response.data;
    };

    const findGroupMemberListByGroupId = async (groupId) => {
    const response = await axios.get(`${API_BASE}/findGroupMemberListByGroupId`, {
        headers,
        params: { groupId },
    });
    return response.data;
    };

    const isPrivileged = async (groupId) => {
    const response = await axios.get(`${API_BASE}/isPrivileged`, {
        headers,
        params: { groupId },
    });
    return response.data;
    };

    const deleteGroupMember = async (groupApplicationId) => {
    return await axios.delete(`${API_BASE}/deleteGroupMember`, {
        headers,
        params: { groupApplicationId },
    });
    };

    const insertGroupApplication = async (dto) => {
    return await axios.post(`${API_BASE}/insertGroupApplication`, dto, { headers });
    };

    const updateGroupApplication = async (dto) => {
    return await axios.put(`${API_BASE}/updateGroupApplication`, dto, { headers });
    };

    const findGroupApplicationByGroupId = async (groupId) => {
    const response = await axios.get(`${API_BASE}/findGroupApplicationByGroupId`, {
        headers,
        params: { groupId },
    });
    return response.data;
    };

    const deleteGroupApplication = async (groupId) => {
    return await axios.delete(`${API_BASE}/deleteGroupApplication`, {
        headers,
        params: { groupId },
    });
    };

    const findAllGroupApplicationByUserId = async () => {
    const response = await axios.get(`${API_BASE}/findAllGroupApplicationByUserId`, {
        headers,
    });
    return response.data;
    };

    const findAllGroupApplicationByGroupId = async (groupId) => {
    const response = await axios.get(`${API_BASE}/findAllGroupApplicationByGroupId`, {
        headers,
        params: { groupId },
    });
    return response.data;
    };

    const deleteGroup = async (groupId) => {
        return await axios.delete(`${API_BASE}/deleteGroup`, {
            headers,
            params: { groupId },
        });
    };

    const findUserNameById = async (userId) => {
    return await axios.get(`${API_BASE}/findUserNameById`, {
        headers,
        params: { userId },
    });
    };

    const insertMeeting = async (formData) => {
    await axios.post(`${API_BASE}/insertMeeting`, formData, {
        headers: {
        ...headers,
        "Content-Type": "multipart/form-data",
        },
    });
    };

    const findMeetingById = async (id) => {
    return await axios.get(`${API_BASE}/findMeetingById`, {
        headers,
        params: { id },
    });
    };

    const findMeetingsByGroupId = async (groupId) => {
    return await axios.get(`${API_BASE}/findMeetingsByGroupId`, {
        headers,
        params: { groupId },
    });
    };

    const updateMeeting = async (dto) => {
        return await axios.put(`${API_BASE}/updateMeeting`, dto, { headers });
    };

    const deleteMeetingById = async (id) => {
        return await axios.delete(`${API_BASE}/deleteMeetingById`, {
            headers,
            params: { id },
        });
    };

    const insertMeetingRequest = async (dto) => {
        return await axios.post(`${API_BASE}/insertMeetingRequest`, dto, { headers });
    };

    const deleteMeetingRequest = async (id) => {
        return await axios.delete(`${API_BASE}/deleteMeetingRequest`, {
            headers,
            params: { id },
        });
    };

    const findMeetingRequestByMeetingId = async (meetingId) => {
    return await axios.get(`${API_BASE}/findMeetingRequestByMeetingId`, {
        headers,
        params: { meetingId },
    });
    };

    const findMeetingRequestNumberById = async (meetingId) => {
    return await axios.get(`${API_BASE}/findMeetingRequestNumberById`, {
        params: { meetingId },
        headers,
    });
    };

    return {
    createGroup,
    updateGroup,
    findMyGroup,
    findAllGroup,
    findGroupById,
    findGroupMemberListByGroupId,
    isPrivileged,
    deleteGroupMember,
    insertGroupApplication,
    updateGroupApplication,
    findGroupApplicationByGroupId,
    deleteGroupApplication,
    findAllGroupApplicationByUserId,
    findAllGroupApplicationByGroupId,
    deleteGroup,
    findUserNameById,
    insertMeeting,
    findMeetingById,
    findMeetingsByGroupId,
    updateMeeting,
    deleteMeetingById,
    insertMeetingRequest,
    deleteMeetingRequest,
    findMeetingRequestByMeetingId,
    findMeetingRequestNumberById,
    };
}

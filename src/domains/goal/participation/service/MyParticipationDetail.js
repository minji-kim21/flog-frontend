// useMyParticipationDetail.js
import { useState, useCallback } from "react";
import axios from "axios";
import baseURL from "../../../../commons/util/apiBaseURL";

export default function useMyParticipationDetail() {
  const [loading, setLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  // 참여 상세 정보 조회 (모든 정보 포함)
  const getMyParticipations = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("로그인이 필요합니다.");
      }

      const response = await axios.get(`${baseURL}/goal/participation/my-challenges`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data.data;
    } catch (error) {
      console.error("참여 챌린지 목록 로딩 실패:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // 특정 참여의 인증 통계 조회
  const getAuthStats = async (participationId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("로그인이 필요합니다.");
      }

      const response = await axios.get(`${baseURL}/goal/participation/${participationId}/auth-stats`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data.data;
    } catch (error) {
      console.error("인증 통계 로딩 실패:", error);
      throw error;
    }
  };

  // 인증 히스토리 조회 (페이징)
  const getAuthHistory = async (participationId, page = 1, size = 20) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("로그인이 필요합니다.");
      }

      const response = await axios.get(`${baseURL}/goal/participation/${participationId}/auth-history`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: { page, size }
      });

      return response.data.data;
    } catch (error) {
      console.error("인증 히스토리 로딩 실패:", error);
      throw error;
    }
  };

  // 인증 가능 여부 체크
  const checkCanAuth = async (participationId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("로그인이 필요합니다.");
      }

      const response = await axios.get(`${baseURL}/goal/participation/${participationId}/can-auth`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      console.error("인증 가능 여부 체크 실패:", error);
      throw error;
    }
  };

  // 인증 제출
  const submitAuth = async (participationId, imageFile, content = "") => {
    try {
      setAuthLoading(true);
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("로그인이 필요합니다.");
      }

      const formData = new FormData();
      formData.append('img', imageFile);
      formData.append('content', content);

      const response = await axios.post(`${baseURL}/goal/participation/${participationId}/auth`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error) {
      console.error("인증 제출 실패:", error);
      throw error;
    } finally {
      setAuthLoading(false);
    }
  };

  return {
    loading,
    authLoading,
    getMyParticipations,
    getAuthStats,
    getAuthHistory,
    checkCanAuth,
    submitAuth,
  };
}
// src/domains/goal/commons/hooks/usePublicChallenges.js
import { useState, useCallback } from "react";
import axios from "axios";
import baseURL from "../../../../commons/util/apiBaseURL";

export default function usePublicChallenges() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadChallenges = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${baseURL}/goal/challenge/public`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (data.success) {
        console.log("챌린지 목록 로드 성공:", data.data);
        setChallenges(data.data);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return { challenges, setChallenges, loadChallenges, loading };
}
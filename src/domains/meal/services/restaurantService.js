// services/restaurantService.js

import axios from "axios";
import baseURL from "../../../commons/util/apiBaseURL";

const API_BASE = `${baseURL}/meal/restaurantReview`;

const insertRestaurantReview = async (review) => {
  return await axios.post(`${API_BASE}/insertRestaurantReview`, review, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

const updateRestaurantReview = async (review) => {
  return await axios.put(`${API_BASE}/updateRestaurantReview`, review, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

const deleteRestaurantReview = async (id) => {
  return await axios.delete(`${API_BASE}/deleteRestaurantReview`, {
    params: { id },
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
};

const findRestaurantReviewListByUserId = async () => {
  const res = await axios.get(`${API_BASE}/findRestaurantReviewListByUserId`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  return res.data;
};

const findRestaurantReviewListByPlaceId = async (placeId) => {
  const res = await axios.get(`${API_BASE}/findRestaurantReviewListByPlaceId`, {
    params: { placeId },
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  return res.data;
};

const findRestaurantReviewById = async (id) => {
  const res = await axios.get(`${API_BASE}/findRestaurantReviewById`, {
    params: { id },
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
  return res.data;
};

const findMyReviewByPlaceId = async (placeId) => {
    const response = await axios.get(`${API_BASE}/findMyReviewByPlaceId`, {
    params: { placeId },
    headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`, // 토큰 포함
    },
    });
    return response.data;
};

export default function useRestaurantService() {
  return {
    insertRestaurantReview,
    updateRestaurantReview,
    deleteRestaurantReview,
    findRestaurantReviewListByUserId,
    findRestaurantReviewListByPlaceId,
    findRestaurantReviewById,
    findMyReviewByPlaceId
  };
}

import axios from "axios";
import baseURL from "../../../commons/util/apiBaseURL";

export default function useCalorieService() {
    // This function can be used to handle calorie-related operations
    const addCalories = async () => {
        // Logic to fetch calories
        const response = await axios.post(`${baseURL}/meal/calorie/insertTodayCalorie`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response.data;
    };

    const getCalories = async () => {
        const response = await axios.get(`${baseURL}/meal/calorie/findTodayTotalCalorie`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response.data;
    };

    const verifyToken = async (token) => {
        const response = await axios.get(`${baseURL}/api/user/verify-token`,  {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    }

    const insertFood = async (mealId, name, calorie) => {
        await axios.post(`${baseURL}/meal/calorie/insertFood`,
            {
            mealId,
            name,
            calorie,
            }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
    }

    const setGoalCalorie = async (goalCalorie) => {
        await axios.post(`${baseURL}/meal/calorie/insertGoalCalorie`, { goalCalorie }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
    }

    const getGoalCalorie = async () => {
        const response = await axios.get(`${baseURL}/meal/calorie/findGoalCalorie`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response.data;
    }

    const getFoodListByMealId = async (mealId) => {
        const response = await axios.get(`${baseURL}/meal/calorie/findFoodListByMealId?mealId=${mealId}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response.data;
    }

    const updateFood = async (id, mealId, name, calorie) => {
        await axios.put(`${baseURL}/meal/calorie/updateFood`,
            {   
            id,
            mealId,
            name,
            calorie,
            }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
    }

    const deleteFood = async (id) => {
        const response = await axios.delete(`${baseURL}/meal/calorie/deleteFood?id=${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
    }

    const findCalorie = async () => {
        const response = await axios.get(`${baseURL}/meal/calorie/findCalorie`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response.data;
    }

    const findfoodListByDate = async (date) => {
        const response = await axios.get(`${baseURL}/meal/calorie/findFoodListByDate?date=${date}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response.data;
    }

    const findGoalCalorieByDate = async (date) => {
        const response = await axios.get(`${baseURL}/meal/calorie/findGoalCalorieByDate?date=${date}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response.data;
    }

    const gptCalorie = async (formData) => {
        const response = await axios.post(
            `${baseURL}/meal/calorie/gptCalorie`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        );
        return response.data;
    };

    const insertDayCalorie = async (date) => {
        const response = await axios.post(
            `${baseURL}/meal/calorie/insertDayCalorie?date=${date}`, 
            {}, // body는 필요 없음
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        );
        return response.data;
    };

    const getMealIdByCalorieId = async (calorieId, type) => {
        const response = await axios.get(`${baseURL}/meal/calorie/getMealIdByCalorieId`, {
            params: { calorieId, type },
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });
        return response.data;
    }

    return {
        addCalories,
        getCalories,
        verifyToken,
        insertFood,
        setGoalCalorie,
        getGoalCalorie,
        getFoodListByMealId,
        updateFood,
        deleteFood,
        findCalorie,
        findfoodListByDate,
        findGoalCalorieByDate,
        gptCalorie,
        insertDayCalorie,
        getMealIdByCalorieId
    };
}
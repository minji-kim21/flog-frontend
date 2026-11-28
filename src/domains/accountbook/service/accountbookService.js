import apiClient from "../../../commons/config/apiClient";
import { useCallback, useMemo } from "react";

export default function useAccountbookService() {
    
    // 거래 내역 조회 (날짜별)
    const getTransactionsByDate = useCallback(async (date) => {
        try {
            // apiClient가 baseURL, 인증 헤더, 응답 처리를 모두 담당합니다.
            return await apiClient.get(`/accountbook/transactions`, {
                params: { date },
            });
        } catch (error) {
            console.error("거래 내역 조회 실패:", error);
            // 401 에러는 apiClient의 응답 인터셉터에서 전역으로 처리됩니다.
            throw error;
        }
    }, []);

    // 거래 내역 검색
    const searchTransactions = useCallback(async (searchParams) => {
        try {
            return await apiClient.get(`/accountbook/transactions/search`, {
                params: searchParams,
            });
        } catch (error) {
            console.error("거래 내역 검색 실패:", error);
            throw error;
        }
    }, []);

    // 거래 내역 저장
    const saveTransaction = useCallback(async (transactionData) => {
        try {
            return await apiClient.post(`/accountbook/transactions`, transactionData);
        } catch (error) {
            console.error("거래 내역 저장 실패:", error);
            throw error;
        }
    }, []);

    // 카테고리 조회
    const getCategories = useCallback(async (type = null) => {
        try {
            const params = type ? { type } : {};
            // apiClient가 응답에서 'result'를 추출하므로, 반환값은 바로 카테고리 객체입니다.
            return await apiClient.get(`/accountbook/categories`, {
                params,
            });
        } catch (error) {
            console.error("카테고리 조회 실패:", error);
            throw error;
        }
    }, []);

    // 거래 내역 수정
    const updateTransaction = useCallback(async (transactionData) => {
        try {
            return await apiClient.put(`/accountbook/transactions`, transactionData);
        } catch (error) {
            console.error("거래 내역 수정 실패:", error);
            throw error;
        }
    }, []);

    // 거래 내역 삭제
    const deleteTransaction = useCallback(async (transactionId) => {
        try {
            return await apiClient.delete(`/accountbook/transactions/${transactionId}`);
        } catch (error) {
            console.error("거래 내역 삭제 실패:", error);
            throw error;
        }
    }, []);

    // 반복 거래 전체 삭제 (원본 + 모든 생성된 반복 거래)
    const deleteRecurringTransactionAll = useCallback(async (originalTransactionId) => {
        try {
            return await apiClient.delete(`/accountbook/transactions/recurring/all/${originalTransactionId}`);
        } catch (error) {
            console.error("반복 거래 전체 삭제 실패:", error);
            throw error;
        }
    }, []);

    // 특정 반복 거래만 삭제 (개별 삭제)
    const deleteRecurringTransactionSingle = useCallback(async (transactionId) => {
        try {
            return await apiClient.delete(`/accountbook/transactions/recurring/single/${transactionId}`);
        } catch (error) {
            console.error("반복 거래 개별 삭제 실패:", error);
            throw error;
        }
    }, []);

    return useMemo(() => ({
        getTransactionsByDate,
        searchTransactions,
        saveTransaction,
        getCategories,
        updateTransaction,
        deleteTransaction,
        deleteRecurringTransactionAll,
        deleteRecurringTransactionSingle
    }), [getTransactionsByDate, searchTransactions, saveTransaction, getCategories, updateTransaction, deleteTransaction, deleteRecurringTransactionAll, deleteRecurringTransactionSingle]);
}

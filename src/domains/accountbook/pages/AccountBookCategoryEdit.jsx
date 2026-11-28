import React, { useState, useMemo, useEffect } from 'react';
import apiClient from '../../../commons/config/apiClient.js';
import { Modal as AntModal, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import TopNavigation from '../../../commons/components/TopNavigation.jsx';
import CategoryTabs from '../components/accountBookSetting/CategoryTabs.jsx';
import CategoryList from '../components/accountBookSetting/CategoryList.jsx';
import BottomNavigation from '../../../commons/components/BottomNavigation.jsx';
import CategoryEditModal from '../components/accountBookSetting/CategoryEditModal.jsx';
import Fab from '../components/accountBookSetting/Fab.jsx';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logoutAction } from '../../../redux/authSlice.js';
import SessionTimeoutModal from '../../exercise/components/commons/SessionTimeoutModal.jsx';

export default function AccountBookCategoryEdit() {
    const [categories, setCategories] = useState({ income: [], expense: [] });
    const [activeTab, setActiveTab] = useState('income');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null); // null: 추가, object: 수정
    const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSessionModalClose = () => {
        dispatch(logoutAction());
        navigate('/');
    };

    const checkAuthToken = () => {
        const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
        if (!token) {
            setIsSessionModalOpen(true);
            return false;
        }
        return true;
    };

    // 모달에 전달할 아이콘 목록을 useMemo를 사용해 한 번만 계산합니다.
    const availableIcons = useMemo(() => {
        const expenseIcons = (categories.expense || []).map(c => c.icon);
        const incomeIcons = (categories.income || []).map(c => c.icon);
        return [...new Set([...expenseIcons, ...incomeIcons])];
    }, [categories]);

    const fetchCategories = async () => {
        if (!checkAuthToken()) return;
        try {
            const res = await apiClient.get("/accountbook/categories");
            // 응답 구조가 { income: [...], expense: [...] } 또는 { result: { income: [...], expense: [...] } }일 수 있음
            let income = [], expense = [];
            if (res.income && res.expense) {
                income = res.income;
                expense = res.expense;
            } else if (res.result && res.result.income && res.result.expense) {
                income = res.result.income;
                expense = res.result.expense;
            }
            setCategories({ income, expense });
        } catch (e) {
            console.error('Error fetching categories:', e);
            if (e.response && e.response.status === 401) {
                setIsSessionModalOpen(true);
            } else {
                message.error("카테고리 정보를 불러오는 데 실패했습니다.");
            }
            setCategories({ income: [], expense: [] });
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleAdd = () => {
        setEditingCategory(null);
        setIsModalOpen(true);
    };

    const handleEdit = (categoryId) => {
        const categoryToEdit = categories[activeTab].find(cat => cat.id === categoryId);
        if (categoryToEdit && categoryToEdit.isDefault) {
            message.warning('기본 카테고리는 수정할 수 없습니다.');
            return;
        }
        setEditingCategory(categoryToEdit);
        setIsModalOpen(true);
    };

    const handleDelete = async (categoryId) => {
        if (!checkAuthToken()) return;
        const categoryToDelete = categories[activeTab].find(cat => cat.id === categoryId);
        if (categoryToDelete && categoryToDelete.isDefault) {
            message.warning('기본 카테고리는 삭제할 수 없습니다.');
            return;
        }
        
        AntModal.confirm({
            title: '정말 삭제하시겠습니까?',
            content: '삭제된 카테고리는 복구할 수 없습니다.',
            okText: '삭제',
            cancelText: '취소',
            onOk: async () => {
                try {
                    console.log("Attempting to delete category:");
                    console.log("  categoryId:", categoryId);
                    console.log("  activeTab (type):", activeTab);
                    await apiClient.delete(`/accountbook/categories/${categoryId}?type=${activeTab}`);
                    message.success('카테고리가 삭제되었습니다.');
                    fetchCategories(); // 목록을 다시 불러와 화면을 갱신합니다。
                } catch (error) {
                    console.error("Delete category error:", error);
                    if (error.response && error.response.status === 401) {
                        setIsSessionModalOpen(true);
                    } else {
                        const errorMessage = error.response && error.response.data && error.response.data.error
                            ? error.response.data.error
                            : '카테고리 삭제에 실패했습니다.';
                        message.error(errorMessage);
                    }
                }
                }
            }
        );
    };

    const handleSave = async (categoryData) => {
        if (!checkAuthToken()) return;
        try {
            const payload = { ...categoryData, type: activeTab };
            if (categoryData.id) { // 수정 모드
                await apiClient.put('/accountbook/categories', payload);
                message.success('카테고리가 수정되었습니다.');
            } else { // 추가 모드
                await apiClient.post('/accountbook/categories', payload);
                message.success('새 카테고리가 추가되었습니다.');
            }
            setIsModalOpen(false);
            fetchCategories(); // 목록을 다시 불러와 화면을 갱신합니다.
        } catch (error) {
            if (error.response && error.response.status === 401) {
                setIsSessionModalOpen(true);
            } else {
                message.error('카테고리 저장에 실패했습니다.');
            }
            console.error("Save category error:", error);
        }
    };

    return (
        <>
            <div className="container category-edit-page">
                <TopNavigation title="카테고리 설정" />
                <CategoryTabs activeTab={activeTab} onTabChange={setActiveTab} />
                <CategoryList categories={categories[activeTab]} onAdd={handleAdd} onEdit={handleEdit} onDelete={handleDelete} />
                <Fab icon={<PlusOutlined />} onClick={handleAdd} />
                {isModalOpen && (
                    <CategoryEditModal
                        visible={isModalOpen}
                        onCancel={() => setIsModalOpen(false)}
                        onSave={handleSave}
                        initialValues={editingCategory}
                        availableIcons={availableIcons}
                        activeTab={activeTab}
                    />
                )}
                <BottomNavigation />
            </div>
            <SessionTimeoutModal isOpen={isSessionModalOpen} onClose={handleSessionModalClose} />
        </>
    );
}

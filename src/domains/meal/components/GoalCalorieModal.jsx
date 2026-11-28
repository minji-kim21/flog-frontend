import React, { useEffect } from 'react';
import { Modal, Form, Input, Button, message } from 'antd';
import useCalorieService from '../services/calorieService';
import '../css/modal.css';

export default function GoalCalorieModal({ isOpen, onClose, children }) {

    const [form] = Form.useForm();
    const { setGoalCalorie } = useCalorieService();

    useEffect(() => {
        if (isOpen) {
        form.resetFields();
        }
    }, [isOpen, form]);

    const handleSubmit = async (values) => {
        try {
            await setGoalCalorie(values.goalCalorie);
            message.success('목표 칼로리가 변경되었습니다!');
            onClose();
            form.resetFields();
        } catch (error) {
            console.error('목표 변경 실패:', error);
            message.error('추가 실패');
        }
    };

    return (
        <Modal
        title={`목표 칼로리 변경`}
        open={isOpen}
        onCancel={onClose}
        footer={null}
        centered
        zIndex={1050}
        className="m-modal"
        >
        <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
        >
            
            <Form.Item
            label="칼로리 (kcal)"
            name="goalCalorie"
            rules={[{ required: true, message: '목표로 할 칼로리를 입력해주세요.' }]}
            >
            <Input type="number" min={0} max={10000} placeholder="목표로 할 칼로리를 입력해주세요. ex)1800" />
            </Form.Item>
            <Form.Item>
            <Button type="primary" htmlType="submit" block className="m-submit-button">
                저장
            </Button>
            </Form.Item>
        </Form>
        </Modal>
    );
}

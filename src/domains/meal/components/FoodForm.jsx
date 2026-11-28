// components/FoodForm.js
import React, { useEffect, useState } from 'react';
import { Form, Input, Button, message, Upload, Divider, Spin } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import useCalorieService from '../services/calorieService';

export default function FoodForm({
  initialName = '',
  initialCalorie = '',
  foodId = null,
  onSubmit,
  onCancel
}) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const { gptCalorie } = useCalorieService();

  useEffect(() => {
    form.setFieldsValue({
      name: initialName,
      calorie: initialCalorie,
      foodId: foodId ?? null,
    });
  }, [initialName, initialCalorie, foodId, form]);

  const handleFinish = async (values) => {
    try {
      await onSubmit({
        ...values,
        foodId: foodId ?? null,
      });
      form.resetFields();
    } catch (err) {
      message.error('처리에 실패했습니다.');
    }
  };

  // ✅ 이미지 업로드 후 GPT로 음식명/칼로리 추정
  const handleImageUpload = async (file) => {
    setLoading(true);
    const formData = new FormData();
    formData.append("image", file);

    try {
      const data = await gptCalorie(formData);

      // 여러 음식인 경우: { foods: [...] }
      if (Array.isArray(data.foods)) {
        if (data.foods.length === 0) {
          throw new Error("음식 목록이 비어있습니다.");
        }

        for (const food of data.foods) {
          const { name, calorie } = food;
          if (name && calorie) {
            await onSubmit({ name: name.trim(), calorie: Number(calorie) });
          }
        }

        message.success(`${data.foods.length}개의 음식이 자동 등록되었습니다.`);
        // 폼 리셋 X → 모달도 닫히지 않음
      }

      // 단일 음식인 경우
      else if (data.name && data.calorie) {
        form.setFieldsValue({
          name: data.name.trim(),
          calorie: Number(data.calorie),
        });
        message.success("자동 입력되었습니다.");
      }

      // 어떤 경우에도 해당하지 않음
      else {
        throw new Error("서버 응답 형식이 올바르지 않습니다.");
      }

    } catch (err) {
      console.error(err);
      message.error("이미지 분석 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }

    return false; // 기본 업로드 동작 방지
  };


  // ✅ File → base64 변환 함수
  const toBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = (error) => reject(error);
    });
  };

  return (
    <div style={{ justifyContent: 'center', width: "100%" }}>
      {/* ✅ 이미지 업로드 영역 */}
      <div>
        <h6>AI 칼로리 계산</h6>
        <Upload
          accept="image/*"
          showUploadList={false}
          beforeUpload={handleImageUpload}
        >
          <div
            style={{
              width: '90vw',
              maxWidth: '311px',
              height: 120,
              backgroundColor: '#f0f0f0',
              border: '2px dashed #ccc',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'background-color 0.3s',
              margin: '0 auto',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#e0e0e0')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#f0f0f0')}
          >
            <div style={{ textAlign: 'center' }}>
              <UploadOutlined style={{ fontSize: 24, marginBottom: 8 }} />
              <div style={{ fontSize: 14, color: '#666' }}>이미지를 클릭하거나 드래그하세요</div>
            </div>
          </div>
        </Upload>
        {loading && <Spin style={{ marginTop: 8 }} />}
      </div>


      {/* ✅ 구분선 (보더 스타일) */}
      <Divider />

      {/* ✅ 기존 입력 폼 */}
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        style={{ width: "100%", 
          paddingTop: -10,
          marginTop: -20, }}
      >
        <Form.Item name="foodId" hidden>
          <Input type="hidden" />
        </Form.Item>

        <Form.Item
          label="음식명"
          name="name"
          rules={[{ required: true, message: '음식명을 입력해주세요.' }]}
          style={{ width: "100%", 
          paddingTop: 0,
          marginTop: 0, }}
        >
          <Input placeholder="예: 닭가슴살, 바나나 등" />
        </Form.Item>

        <Form.Item
          label="칼로리 (kcal)"
          name="calorie"
          rules={[
            { required: true, message: '칼로리를 입력해주세요.' },
            {
              validator: (_, value) =>
                value >= 0 && value <= 10000
                  ? Promise.resolve()
                  : Promise.reject(new Error('0 이상 10000 이하의 값을 입력해주세요.')),
            },
          ]}
          style={{ width: "100%", 
          paddingTop: 0,
          marginTop: -10, }}
        >
          <Input type="number" min={0} max={10000} placeholder="예: 120" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block className="m-submit-button">
            저장
          </Button>
          {onCancel && (
            <Button block style={{ marginTop: '8px' }} onClick={onCancel}>
              취소
            </Button>
          )}
        </Form.Item>
      </Form>
    </div>
  );
}

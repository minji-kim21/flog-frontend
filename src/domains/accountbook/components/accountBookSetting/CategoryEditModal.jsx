import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Modal, Input, message } from 'antd';
import './css/CategoryEditModal.css';
import { getCategoryIcon } from '../../components/services/categoryIcons';

const CategoryEditModal = ({ visible, onCancel, onSave, initialValues, availableIcons, activeTab }) => {
  const [name, setName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('');

  useEffect(() => {
    if (visible) {
      setName(initialValues?.name || '');
      setSelectedIcon(initialValues?.icon || '');
    }
  }, [visible, initialValues]);

  const handleSave = () => {
    if (!name.trim()) {
      message.error('카테고리 이름을 입력해주세요.');
      return;
    }
    if (!selectedIcon) {
      message.error('아이콘을 선택해주세요.');
      return;
    }
    onSave({ id: initialValues?.id, name, icon: selectedIcon });
  };

  const isEditing = !!initialValues;
  const categoryType = activeTab === 'expense' ? '지출' : '입금';
  const modalTitle = isEditing ? `${categoryType} 카테고리 수정` : `${categoryType} 카테고리 추가`;

  return (
    <Modal
      title={modalTitle}
      open={visible}
      onCancel={onCancel}
      onOk={handleSave}
      okText="저장"
      cancelText="취소"
      okButtonProps={{
        style: { backgroundColor: 'black' },
      }}
      centered
      width={375}
    >
      <div className="category-modal-content">
        <Input
          placeholder="카테고리 이름 (예: 장보기)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={10}
          showCount
        />
        <div className="icon-picker">
          <p>아이콘 선택</p>
          <div className="icon-grid">
            {availableIcons.map((iconIdentifier) => {
              const IconComponent = getCategoryIcon(iconIdentifier);
              return (
                <button
                  key={iconIdentifier}
                  className={`icon-btn ${selectedIcon === iconIdentifier ? 'selected' : ''}`}
                  onClick={() => setSelectedIcon(iconIdentifier)}
                  aria-label={iconIdentifier}
                >
                  <IconComponent width="28px" height="28px" color="rgb(105, 105, 105)" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Modal>
  );
};

CategoryEditModal.propTypes = {
  visible: PropTypes.bool.isRequired,
  onCancel: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  initialValues: PropTypes.object,
  availableIcons: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeTab: PropTypes.oneOf(['income', 'expense']).isRequired,
};

export default CategoryEditModal;

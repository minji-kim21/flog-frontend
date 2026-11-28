import React, { useRef, useState } from 'react';
import '../css/ThumbnailSelector.css';

export default function ThumbnailSelector({ image, onImageChange }) {
  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      onImageChange(imageUrl, file); // 부모로 전달
    }
  };

  return (
    <div className="thumbnail-section">


      <div className="thumbnail-box" onClick={handleClick}>
        <img
          src={image || '/default-thumbnail.png'}
          alt="썸네일 미리보기"
          className="thumbnail-image"
        />
        <div className="thumbnail-overlay"><i className="bi bi-camera"></i> 사진 선택</div>
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
      </div>
    </div>
  );
}
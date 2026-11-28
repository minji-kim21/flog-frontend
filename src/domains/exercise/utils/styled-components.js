// utils/styled-components.js
import styled from 'styled-components';

export const Container = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  background: #333;
  border-radius: 8px;
  overflow: hidden;
`;

export const ZoomBox = styled.div`
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.6);
  padding: 0.5rem 1rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const ZoomInput = styled.input`
  width: 120px;
  cursor: pointer;
`;

export const ZoomLabel = styled.span`
  color: white;
  font-size: 0.9rem;
`;

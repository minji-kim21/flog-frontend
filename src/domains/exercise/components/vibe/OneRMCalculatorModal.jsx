import React from 'react';
import { Modal } from 'react-bootstrap';
import OneRMCalculator from './OneRMCalculator';

export default function OneRMCalculatorModal({ show, handleClose }) {
    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>1RM 계산기</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <OneRMCalculator />
            </Modal.Body>
        </Modal>
    );
}

import { Offcanvas, Button } from 'react-bootstrap';
import { useState } from 'react';
import '../../../css/Photo/option/PhotoOptionOffcanvas.css';
import DeleteModal from '../../commons/DeleteModal.jsx';

export default function PhotoOptionOffcanvas({ show, handleClose, onEdit, onDelete }){
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

    const handleDeleteClick = () => {
        setDeleteModalOpen(true);
    };

    const handleConfirmDelete = () => {
        onDelete(); // 기존의 삭제 함수 호출
        setDeleteModalOpen(false);
    };

    return(
        <>
            <Offcanvas show={show} onHide={handleClose} placement="bottom" className="ex-photo-option-offcanvas-custom"
            style={{minWidth: '375px', maxWidth: '425px', margin: '0 auto'}}>
                <Offcanvas.Header closeButton>
                    {/* <Offcanvas.Title>게시물 옵션</Offcanvas.Title> */}
                </Offcanvas.Header>
                <Offcanvas.Body className="d-flex flex-column">
                    <Button variant="outline" className="ex-photo-option-edit-btn" onClick={onEdit}>
                        수정
                    </Button>
                    <Button variant="outline" className='ex-photo-option-delete-btn' onClick={handleDeleteClick}>
                        삭제
                    </Button>
                </Offcanvas.Body>
            </Offcanvas>

            <DeleteModal 
                isOpen={isDeleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleConfirmDelete}
                title="게시물 삭제"
                message="정말로 이 게시물을 삭제하시겠습니까?"
                confirmText="삭제"
            />
        </>
    )
}
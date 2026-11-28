// src/domains/exercise/components/ExerciseLogList.jsx
import { useState } from 'react';
import ActionConfirmModal from './commons/ActionConfirmModal';
import DeleteModal from './commons/DeleteModal'; // DeleteModal 임포트
import "../css/exerciseCommons/ExFont.css";
import useExerciseService from '../service/exerciseService';
import useExPageService from '../service/exPageService';

export default function ExerciseLogList({ exerciseLog, onDeleteSuccess }) {
    const [isActionModalOpen, setActionModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false); // DeleteModal 상태 추가
    const [selectedLog, setSelectedLog] = useState(null);

    const exerciseService = useExerciseService();
    const exPageService = useExPageService();

    const handleLogClick = (log) => {
        setSelectedLog(log);
        setActionModalOpen(true);
    };

    const handleEditConfirm = () => {
        console.log("수정 작업 실행:", selectedLog.id);
        exPageService.goToExEdit(selectedLog.id);
        setActionModalOpen(false);
        setSelectedLog(null);
    };

    const handleDeleteConfirm = () => {
        // ActionConfirmModal 닫고 DeleteModal 열기
        setActionModalOpen(false);
        setDeleteModalOpen(true);
        // selectedLog는 DeleteModal에서 사용되므로 여기서 null로 만들지 않습니다.
    };

    const handleFinalDeleteConfirm = async() => {
        console.log("최종 삭제 실행:", selectedLog);
        try{
            const res = await exerciseService.deleteExerciseLog(selectedLog.id);
            if (onDeleteSuccess) {
                onDeleteSuccess();
            }
        } catch (error){
            console.error("삭제 실패", error);
        }
        setDeleteModalOpen(false);
        setSelectedLog(null);
    };

    const handleCloseActionModal = () => {
        setActionModalOpen(false);
        setSelectedLog(null);
    };

    const handleCloseDeleteModal = () => {
        setDeleteModalOpen(false);
        setSelectedLog(null);
    };

    if (!exerciseLog || exerciseLog.length === 0) {
        return (
            <>
                <hr className='ex-exercise-logList-hr'/>
                <p className="text-center ex-bottom-padding">운동 기록이 없습니다.</p>
            </>
        );
    }

    return (
        <div className='ex-bottom-padding'>
            
            {exerciseLog.map((log, index) => (
                <div key={index} onClick={() => handleLogClick(log)} style={{ cursor: 'pointer' }}>
                    <hr className='ex-exercise-logList-hr'/>
                    <div className='px-3'>
                        <span className="ex-exercise-record-log-title">
                            {log.exerciseName}
                        </span>
                        <span className='ex-exercise-record-log-sector'>{log.sector}</span>
                        <div className="ex-exercise-record-log-text">
                            <span>기록</span>
                            <hr className="ex-exercise-margin-zero"/>
                            <div className="row">
                                <div className="col text-center">세트</div>
                                <div className="col text-center">kg/km</div>
                                <div className="col text-center">횟수/분</div>
                            </div>
                        </div>
                        <div className="mb-3">
                            {log.sets.map((set, setIndex) => (
                                <div key={setIndex}>
                                    <div className="row ex-exercise-record-log-text">
                                        <div className="col text-center">
                                            <span className="ex-exercise-record-log-bg">{setIndex+1}</span>
                                        </div>
                                        <div className="col text-center">
                                            <span className="ex-exercise-record-log-bg">{set.intensity}</span>
                                        </div>
                                        <div className="col text-center">
                                            <span className="ex-exercise-record-log-bg">{set.reps}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ))}

            {/* ActionConfirmModal 렌더링 */}
            <ActionConfirmModal
                isOpen={isActionModalOpen}
                onClose={handleCloseActionModal}
                onEditConfirm={handleEditConfirm}
                onDeleteConfirm={handleDeleteConfirm}
                title="기록 관리"
                message={
                        <>
                            이 운동 기록에 대해<br />
                            어떤 작업을 하시겠습니까?
                        </>
                    }
                editButtonText="수정"
                deleteButtonText="삭제"
                cancelButtonText="취소"
            />

            {/* DeleteModal 렌더링 */}
            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleFinalDeleteConfirm}
                title="기록 삭제"
                message={
                    <>
                        선택하신 운동 기록을<br />
                        정말로 삭제하시겠습니까?
                    </>
                }
                confirmText="삭제"
            />
        </div>
    );
}

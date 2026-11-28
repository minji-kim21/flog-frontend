import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { message, Modal } from "antd";
import BottomNavigation from "../../../commons/components/BottomNavigation";
import TopNavigation from "../../../commons/components/TopNavigation";
import EditTab from "../components/accountBookEdit/EditTab";
import AmountEditor from "../components/accountBookEdit/AmountEditor";
import RecurrenceInfo from "../components/accountBookEdit/RecurrenceInfo";
import RecurrenceEditor from "../components/accountBookEdit/RecurrenceEditor";
import CategoryEditor from "../components/accountBookEdit/CategoryEditor";
import MemoEditor from "../components/accountBookEdit/MemoEditor";
import DateEditor from "../components/accountBookEdit/DateEditor";
import apiClient from "../../../commons/config/apiClient";
import { useDispatch } from "react-redux";
import { logoutAction } from "../../../redux/authSlice.js";
import SessionTimeoutModal from "../../exercise/components/commons/SessionTimeoutModal.jsx";

export default function AccountBookEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState(null);
  const [categories, setCategories] = useState({ income: [], expense: [] });
  const [selectedDate, setSelectedDate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();

  const handleModalClose = () => {
    dispatch(logoutAction());
    navigate("/");
  };

  const checkAuthToken = () => {
    const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
    if (!token) {
      setIsModalOpen(true);
      return false;
    }
    return true;
  };

  // 카테고리 이름을 찾는 함수
  const findCategoryName = (transaction, categories) => {
    if (!transaction || !categories) return '';
    
    const categoryList = categories[transaction.type] || [];
    const categoryId = transaction.type === 'income' ? transaction.incomeCategoryId : transaction.expenseCategoryId;
    const category = categoryList.find(cat => cat.id === categoryId);
    
    return category ? category.name : '';
  };

  useEffect(() => {
    if (!checkAuthToken()) return;

    const fetchTransaction = async () => {
      try {
        const allTransactions = await apiClient.get('/accountbook/transactions/all');
        let foundTx = allTransactions.find(tx => tx.id === parseInt(id, 10));
        
        if (foundTx) {
          // 반복 거래인지 확인
          const isRecurringTransaction = foundTx && (
            foundTx.memo?.includes('(자동반복)') ||
            foundTx.memo?.includes('(반복)') ||
            (foundTx.originalTransactionId !== null && foundTx.originalTransactionId !== undefined)
          );
          
          // 원본 반복 거래인지 확인 (originalTransactionId가 null이고 recurrenceType이 설정된 경우)
          const isOriginalRecurringTransaction = foundTx && 
            (foundTx.originalTransactionId === null || foundTx.originalTransactionId === undefined) &&
            foundTx.recurrenceType && foundTx.recurrenceType.toString().toUpperCase() !== 'NONE';

          let currentRecurrenceIndex = null;
          let originalRecurrenceType = foundTx.recurrenceType;
          let originalRecurrenceCount = foundTx.recurrenceCount;

          // 반복 거래인 경우 몇 번째인지 계산
          if (isRecurringTransaction || isOriginalRecurringTransaction) {
            
            if (isOriginalRecurringTransaction) {
              // 원본 반복 거래인 경우
              currentRecurrenceIndex = 1;
              originalRecurrenceType = foundTx.recurrenceType;
              originalRecurrenceCount = foundTx.recurrenceCount || 1;
              
            } else if (foundTx.memo?.includes('(자동반복)') && foundTx.originalTransactionId) {
              // 자동반복 거래 - originalTransactionId로 원본 찾기
              const originalTx = allTransactions.find(tx => tx.id === foundTx.originalTransactionId);
              
              if (originalTx) {
                // 같은 originalTransactionId를 가진 모든 거래들과 원본 거래를 포함해서 날짜순으로 정렬
                const recurringTxs = allTransactions
                  .filter(tx => 
                    tx.originalTransactionId === foundTx.originalTransactionId || 
                    tx.id === foundTx.originalTransactionId
                  )
                  .sort((a, b) => new Date(a.date) - new Date(b.date));
                
                // 현재 거래가 몇 번째인지 찾기
                const foundIndex = recurringTxs.findIndex(tx => tx.id === foundTx.id);
                currentRecurrenceIndex = foundIndex !== -1 ? foundIndex + 1 : 2;
                
                originalRecurrenceType = originalTx.recurrenceType || 'MONTHLY';
                // recurrenceCount는 원본에 설정된 값을 우선 사용
                originalRecurrenceCount = originalTx.recurrenceCount || 1;
                
              } else {
                currentRecurrenceIndex = 2; // 기본값
                originalRecurrenceType = foundTx.recurrenceType || 'MONTHLY';
                originalRecurrenceCount = foundTx.recurrenceCount || 0;
              }
            } else if (foundTx.recurrenceType && foundTx.recurrenceType.toString().toUpperCase() !== 'NONE') {
              // 원본 반복 거래
              currentRecurrenceIndex = 1;
              originalRecurrenceType = foundTx.recurrenceType;
              
              // 이 원본 거래와 관련된 모든 자동반복 거래들 찾기
              const relatedAutoRepeats = allTransactions.filter(tx => tx.originalTransactionId === foundTx.id);
              
              // recurrenceCount는 원본에 설정된 값을 우선 사용
              originalRecurrenceCount = foundTx.recurrenceCount || 1;
              
            } else if (foundTx.memo?.includes('(반복)')) {
              // 메모에 (반복)이 있는 원본 반복 거래
              
              // 같은 패턴의 반복 거래들 찾기 (메모가 비슷한 것들)
              const baseMemo = foundTx.memo.replace(' (반복)', '');
              const relatedTxs = allTransactions
                .filter(tx => {
                  if (!tx || !tx.memo) return false;
                  const isOriginal = tx.memo === foundTx.memo;
                  const isAutoRepeat = tx.memo.includes(`${baseMemo} (자동반복)`);
                  const isSameTypeAmount = tx.type === foundTx.type && tx.amount === foundTx.amount;
                  return (isOriginal || isAutoRepeat) && isSameTypeAmount;
                })
                .sort((a, b) => new Date(a.date) - new Date(b.date));
              
              // 현재 거래가 몇 번째인지 다시 계산
              const foundIndex = relatedTxs.findIndex(tx => tx.id === foundTx.id);
              currentRecurrenceIndex = foundIndex !== -1 ? foundIndex + 1 : 1;
              
              // recurrenceCount는 원본에 설정된 값을 우선 사용
              originalRecurrenceType = foundTx.recurrenceType || 'MONTHLY'; // 기본값
              originalRecurrenceCount = foundTx.recurrenceCount || 1;
              
            } else if (foundTx.originalTransactionId) {
              // originalTransactionId가 있는 기타 경우
              const originalTx = allTransactions.find(tx => tx.id === foundTx.originalTransactionId);
              
              if (originalTx) {
                const recurringTxs = allTransactions
                  .filter(tx => tx.originalTransactionId === foundTx.originalTransactionId || tx.id === foundTx.originalTransactionId)
                  .sort((a, b) => new Date(a.date) - new Date(b.date));
                
                const foundIndex = recurringTxs.findIndex(tx => tx.id === foundTx.id);
                currentRecurrenceIndex = foundIndex !== -1 ? foundIndex + 1 : 2;
                originalRecurrenceType = originalTx.recurrenceType || 'MONTHLY';
                originalRecurrenceCount = originalTx.recurrenceCount || 0;
                
              } else {
                // 원본을 찾을 수 없는 경우
                currentRecurrenceIndex = 1;
                originalRecurrenceType = foundTx.recurrenceType || 'MONTHLY';
                originalRecurrenceCount = foundTx.recurrenceCount || 0;
              }
            } else {
              // 기타 반복 거래 (null 값 처리)
              currentRecurrenceIndex = 1;
              originalRecurrenceType = foundTx.recurrenceType || 'MONTHLY';
              originalRecurrenceCount = foundTx.recurrenceCount || 0;
            }
          }

          const recurrenceEngToKor = {
            'NONE': '반복없음',
            'WEEKLY': '매주', 
            'MONTHLY': '매월',
            'YEARLY': '매년'
          };
          
          setTransaction({
            ...foundTx,
            recurrence: recurrenceEngToKor[originalRecurrenceType?.toString().toUpperCase()] || "반복없음",
            recurrenceCount: originalRecurrenceCount,
            isRecurring: isRecurringTransaction || isOriginalRecurringTransaction,
            currentRecurrenceIndex: currentRecurrenceIndex,
            recurrenceType: originalRecurrenceType // 원본의 recurrenceType을 사용
          });
          
          setSelectedDate(new Date(foundTx.date));
        } else {
          message.error("거래 내역을 찾을 수 없습니다.");
          navigate("/accountbook");
        }
      } catch (error) {
        if (error.response && error.response.status === 401) {
            setIsModalOpen(true);
        } else {
            message.error("거래 내역을 불러오는데 실패했습니다.");
            navigate("/accountbook");
        }
      }
    };

    const fetchCategories = async () => {
      try {
        const result = await apiClient.get('/accountbook/categories');
        
        const processCategories = (cats) => cats.map(cat => ({
          ...cat,
          color: cat.color || '#1890ff'
        }));
        
        setCategories({
          income: processCategories(result.income || []),
          expense: processCategories(result.expense || [])
        });
      } catch (error) {
        if (error.response && error.response.status === 401) {
            setIsModalOpen(true);
        } else {
            message.error("카테고리 정보를 불러오는데 실패했습니다.");
        }
      }
    };

    fetchTransaction();
    fetchCategories();
  }, [id, navigate]);

  const handleSave = async () => {
    if (!checkAuthToken()) return;
    if (!transaction || !selectedDate) {
      message.error("데이터를 저장할 수 없습니다.");
      return;
    }

    try {
      // 백엔드가 기대하는 필드들만 전송
      const originalDate = dayjs(transaction.date);
      const newDate = dayjs(selectedDate);
      
      // 날짜는 변경하되 시간은 원본 유지
      const updatedDateTime = originalDate
        .year(newDate.year())
        .month(newDate.month())
        .date(newDate.date());

      const updatedTransaction = {
        id: transaction.id,
        amount: transaction.amount,
        memo: transaction.memo,
        type: transaction.type,
        date: updatedDateTime.format('YYYY-MM-DDTHH:mm:ss'),
        incomeCategoryId: transaction.incomeCategoryId,
        expenseCategoryId: transaction.expenseCategoryId,
        recurrenceType: transaction.recurrenceType,
        recurrenceCount: transaction.recurrenceCount,
        originalTransactionId: transaction.originalTransactionId
      };

      await apiClient.put('/accountbook/transactions', updatedTransaction);
      message.success('수정사항이 저장되었습니다.');
      navigate(-1);
    } catch (error) {
        if (error.response && error.response.status === 401) {
            setIsModalOpen(true);
        } else {
            message.error('거래 수정에 실패했습니다.');
        }
    }
  };

  const handleDelete = async () => {
    if (!checkAuthToken()) return;
    try {
      // 반복 거래인 경우 삭제 옵션 선택
      if (transaction.isRecurring) {
        Modal.confirm({
          title: '반복 거래 삭제',
          content: (
            <div>
              <p>반복 거래의 삭제 방법을 선택해주세요:</p>
              <div style={{ marginTop: '16px' }}>
                <div><strong>개별 삭제:</strong> 이 거래만 삭제됩니다.</div>
                <div><strong>전체 삭제:</strong> 관련된 모든 반복 거래가 삭제됩니다.</div>
              </div>
            </div>
          ),
          okText: '개별 삭제',
          okType: 'danger',
          cancelText: '취소',
          onOk: async () => {
            // 개별 삭제
            const response = await apiClient.delete(`/accountbook/transactions/recurring/single/${id}`);
            message.success('해당 내역이 삭제되었습니다.');
            navigate('/accountbook');
          },
          onCancel: () => {
            // 취소 - 아무것도 하지 않음
          },
          footer: (_, { OkBtn, CancelBtn }) => (
            <div>
              <button 
                key="all-delete"
                style={{
                  marginRight: '8px',
                  padding: '4px 15px',
                  border: '1px solid #ff4d4f',
                  backgroundColor: '#ff4d4f',
                  color: 'white',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
                onClick={async () => {
                  try {
                    // 전체 삭제
                    // 원본 거래인 경우: 자신의 ID 사용
                    // 자동반복 거래인 경우: originalTransactionId 사용
                    let originalId;
                    
                    console.log('=== 전체 삭제 디버깅 ===');
                    console.log('transaction:', transaction);
                    console.log('transaction.id:', transaction.id);
                    console.log('transaction.originalTransactionId:', transaction.originalTransactionId);
                    console.log('transaction.memo:', transaction.memo);
                    console.log('transaction.isRecurring:', transaction.isRecurring);
                    
                    if (transaction.originalTransactionId) {
                      // 자동반복 거래인 경우
                      originalId = transaction.originalTransactionId;
                      console.log('자동반복 거래 - originalId:', originalId);
                    } else {
                      // 원본 거래인 경우
                      originalId = transaction.id;
                      console.log('원본 거래 - originalId:', originalId);
                    }
                    
                    console.log('최종 originalId:', originalId);
                    console.log('API 호출:', `/accountbook/transactions/recurring/all/${originalId}`);
                    
                    const response = await apiClient.delete(`/accountbook/transactions/recurring/all/${originalId}`);
                    console.log('API 응답:', response);
                    console.log('API 응답 데이터:', response.data);
                    
                    if (response.data && response.data.result === 'error') {
                      throw new Error(response.data.message || '서버에서 오류가 발생했습니다.');
                    }
                    
                    message.success('모든 반복 내역이 삭제되었습니다.');
                    navigate('/accountbook');
                    Modal.destroyAll();
                  } catch (error) {
                    console.error('전체 삭제 실패:', error);
                    if (error.response && error.response.status === 401) {
                        setIsModalOpen(true);
                    } else {
                        const errorMessage = error.response?.data?.message || error.message || '알 수 없는 오류가 발생했습니다.';
                        message.error(`전체 삭제에 실패했습니다: ${errorMessage}`);
                    }
                  }
                }}
              >
                전체 삭제
              </button>
              <OkBtn />
              <CancelBtn />
            </div>
          ),
        });
      } else {
        // 일반 거래 삭제 확인
        Modal.confirm({
          title: '거래 삭제',
          content: '이 거래를 삭제하시겠습니까?',
          okText: '삭제',
          okType: 'danger',
          cancelText: '취소',
          onOk: async () => {
            const response = await apiClient.delete(`/accountbook/transactions/${id}`);
            message.success('내역이 삭제되었습니다.');
            navigate('/accountbook');
          }
        });
      }
    } catch (error) {
        if (error.response && error.response.status === 401) {
            setIsModalOpen(true);
        } else {
            message.error('거래 삭제에 실패했습니다.');
        }
    }
  };

  // 영수증에서 추출된 정보를 폼에 적용
  const handleReceiptExtracted = (receiptInfo) => {
    console.log('추출된 영수증 정보:', receiptInfo);
    
    // 상호명을 메모에 추가
    if (receiptInfo.storeName) {
      setMemo(receiptInfo.storeName);
    }
    
    // 금액 설정
    if (receiptInfo.totalAmount && receiptInfo.totalAmount > 0) {
      setAmount(receiptInfo.totalAmount);
    }
    
    // 날짜 설정
    if (receiptInfo.date) {
      setDate(receiptInfo.date);
    }
    
    // 지출로 타입 설정
    setType('EXPENSE');
    
    // 추출된 아이템들이 있으면 메모에 추가
    if (receiptInfo.items && receiptInfo.items.length > 0) {
      const itemsText = receiptInfo.items
        .map(item => `${item.name}: ${item.amount.toLocaleString()}원`)
        .join(', ');
      setMemo(`${receiptInfo.storeName || ''} (${itemsText})`);
    }
  };

  return (
    <>
        <div className="container">
        <TopNavigation />
        <EditTab onSave={handleSave} onDelete={handleDelete} />
        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
            {transaction && selectedDate && (
            <>
                <DateEditor date={selectedDate} onChange={setSelectedDate} />
                <AmountEditor
                amount={transaction.amount}
                onChange={(newAmount) =>
                    setTransaction((prev) => ({ ...prev, amount: newAmount }))
                }
                />
                <MemoEditor
                memo={transaction.memo || ''}
                onChange={(newMemo) =>
                    setTransaction((prev) => ({ ...prev, memo: newMemo }))
                }
                />
                <CategoryEditor
                categories={categories[transaction.type] || []}
                selectedCategoryId={transaction.type === 'income' ? transaction.incomeCategoryId : transaction.expenseCategoryId}
                transactionType={transaction.type}
                onSelect={(newCategoryObject) =>
                    setTransaction((prev) => ({ ...prev, 
                    categoryName: newCategoryObject.name,
                    [`${transaction.type}CategoryId`]: newCategoryObject.id 
                    }))
                }
                />
                {transaction.isRecurring ? (
                <RecurrenceInfo
                    isRecurring={transaction.isRecurring}
                    recurrenceType={transaction.recurrenceType}
                    recurrenceCount={transaction.recurrenceCount}
                    currentRecurrenceIndex={transaction.currentRecurrenceIndex}
                    memo={transaction.memo}
                    createdOccurrences={transaction.createdOccurrences}
                />
                ) : (
                <RecurrenceEditor
                    value={transaction.recurrence}
                    recurrenceCount={transaction.recurrenceCount}
                    isRecurring={false} // 수정 모드에서는 항상 false로 설정
                    currentRecurrenceIndex={transaction.currentRecurrenceIndex}
                    memo={transaction.memo}
                    onChange={(newRecurrence) => {
                    // recurrence 값 변환 (한글 -> 영어)
                    const recurrenceKorToEng = {
                        '반복없음': 'NONE',
                        '매주': 'WEEKLY',
                        '매월': 'MONTHLY',
                        '매년': 'YEARLY'
                    };
                    const recurrenceType = recurrenceKorToEng[newRecurrence] || 'NONE';
                    
                    setTransaction((prev) => ({ 
                        ...prev, 
                        recurrence: newRecurrence,
                        recurrenceType: recurrenceType
                    }));
                    }}
                    onRecurrenceCountChange={(newCount) => {
                    setTransaction((prev) => ({ ...prev, recurrenceCount: newCount }));
                    }}
                />
                )}
            </>
            )}
        </div>
        <BottomNavigation />
        </div>
        <SessionTimeoutModal isOpen={isModalOpen} onClose={handleModalClose} />
    </>
  );
}

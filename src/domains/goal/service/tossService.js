import { loadTossPayments } from '@tosspayments/payment-sdk';

const clientKey = 'test_ck_AQ92ymxN34PaMgK95PJP3ajRKXvd'; 

export const requestPayment = async (amount, orderName, user) => {
  const tossPayments = await loadTossPayments(clientKey);
  
  tossPayments.requestPayment('카드', {
    amount: amount,
    orderId: `${user.id}_${new Date().getTime()}`,
    orderName: orderName,
    customerName: user.nickname,
    successUrl: `${window.location.origin}/goal/toss/success`,
    failUrl: `${window.location.origin}/goal/toss/fail`,
  });
};

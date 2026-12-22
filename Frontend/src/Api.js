const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api/payments`;

export const createOrder = async (amount, currency = 'INR') => {
  const response = await fetch(`${API_BASE_URL}/create-order?amount=${amount}&currency=${currency}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Order creation failed');
  }
  
  return response.json();
};

export const verifyPayment = async (orderId, paymentId, signature) => {
  const response = await fetch(`${API_BASE_URL}/verify-payment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ orderId, paymentId, signature }),
  });
  
  const data = await response.json();
  return data;
};
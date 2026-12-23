const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY_ID;

import React, { useState, useRef } from 'react';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function createOrderWithWakeup(payload, onStatus, shouldCancel) {
  const MAX_WAIT_MS = 75000;
  const RETRY_DELAY_MS = 3000;
  const FETCH_TIMEOUT_MS = 12000;
  const startTime = Date.now();

  //  Real 1-second ticker so the 6s / 15s / 30s messages render on time
  const ticker = setInterval(() => {
    if (shouldCancel()) return;
    const elapsedSec = Math.floor((Date.now() - startTime) / 1000);
    if (elapsedSec >= 15) {
      onStatus(`Still waking up server (${elapsedSec}s)... almost ready!`);
    } else if (elapsedSec >= 6) {
      onStatus(`Server is waking up (${elapsedSec}s)... takes ~40–50s on first load`);
    } else {
      onStatus('Creating order...');
    }
  }, 1000);

  try {
    while (Date.now() - startTime < MAX_WAIT_MS) {
      if (shouldCancel()) throw new Error('CANCELLED');

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

      try {
        const response = await fetch(`${API_BASE_URL}/api/payments/order`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        clearTimeout(timer);

        if ([502, 503, 504].includes(response.status)) {
          await sleep(RETRY_DELAY_MS);
          continue;
        }

        const rawText = await response.text();
        let parsed = null;
        try { parsed = rawText ? JSON.parse(rawText) : null; } catch { parsed = null; }

        if (!response.ok) {
          throw new Error(parsed?.error || rawText || `Order creation failed (${response.status})`);
        }
        return parsed;
      } catch (err) {
        clearTimeout(timer);
        if (err?.message === 'CANCELLED') throw err;
        const msg = err?.message || '';
        const isRetryable =
          err?.name === 'AbortError' ||
          msg.includes('Failed to fetch') ||
          msg.includes('NetworkError') ||
          msg.includes('Load failed');
        if (!isRetryable) throw err;
        await sleep(RETRY_DELAY_MS);
      }
    }
    throw new Error('Server took longer than 75 seconds to wake up. Please tap again.');
  } finally {
    clearInterval(ticker);
  }
}

function Cart({ open, cart, total, onClose, removeFromCart, onPaymentSuccess }) {
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState('');
  const cancelRef = useRef(false);

  if (!open) return null;

  const clearState = () => {
    cancelRef.current = true;
    setLoading(false);
    setStatusText('');
  };

  const handlePayment = async () => {
    if (cart.length === 0) { alert('Your cart is empty!'); return; }
    cancelRef.current = false;
    setLoading(true);
    setStatusText('Creating order...');

    try {
      const payload = {
        amount: total,
        currency: 'INR',
        items: cart.map(item => ({
          mealId: item.id,
          mealName: item.name,
          mealThumb: item.image,
          quantity: 1,
          price: item.price,
        })),
      };

      const orderData = await createOrderWithWakeup(
        payload,
        setStatusText,
        () => cancelRef.current
      );

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';

      script.onload = () => {
        const options = {
          key: RAZORPAY_KEY,
          amount: orderData.amount,
          currency: orderData.currency,
          name: "MealMaster",
          description: `Payment for ${cart.length} item(s)`,
          order_id: orderData.id,
          locale: "en",
          method: { upi: true, card: true, netbanking: true, wallet: true, paylater: true },
          prefill: { name: "John Doe", email: "john@example.com", contact: "9999999999" },
          theme: { color: "#ff3044" },

          handler: async function (response) {
            try {
              setStatusText('Verifying payment...');
              const verifyRes = await fetch(`${API_BASE_URL}/api/payments/verify`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  razorpayOrderId: response.razorpay_order_id,
                  razorpayPaymentId: response.razorpay_payment_id,
                  razorpaySignature: response.razorpay_signature,
                }),
              });

              const data = await verifyRes.json();
              if (data.success) {
                onPaymentSuccess({
                  paymentId: response.razorpay_payment_id,
                  orderId: response.razorpay_order_id,
                  signature: response.razorpay_signature,
                  status: data.status,
                  amount: data.amount,
                  method: data.method,
                  timestamp: data.timestamp
                });
              } else {
                alert('❌ Payment verification failed: ' + (data.error || 'Unknown error'));
              }
            } catch (err) {
              alert('❌ Could not verify payment.');
            } finally {
              setLoading(false);
              setStatusText('');
            }
          },

          modal: {
            ondismiss: async function () {
              clearState();
              alert('❌ Payment was cancelled.');

              await fetch(`${API_BASE_URL}/api/payments/order/fail`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ razorpayOrderId: orderData.id }),
              });
            }
          }
        };

        const rzp = new Razorpay(options);

        rzp.on('payment.failed', async function (response) {
          alert(`❌ Payment Failed: ${response.error.description}`);
          clearState();

          await fetch(`${API_BASE_URL}/api/payments/order/fail`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ razorpayOrderId: orderData.id }),
          });
        });

        setStatusText('');
        rzp.open();
        setLoading(false);
      };

      document.body.appendChild(script);
    } catch (error) {
      if (error.message !== 'CANCELLED') {
        alert('❌ Failed to initiate payment: ' + error.message);
      }
      clearState();
    }
  };

  return (
    <div
      style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}
      onClick={() => { clearState(); onClose(); }}
    >
      <div
        style={{ backgroundColor: '#212529', maxWidth: '600px', width: '100%', maxHeight: '90vh', borderRadius: '16px', padding: '32px', boxShadow: '0 20px 60px rgba(0,0,0,0.8)', display: 'flex', flexDirection: 'column' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ color: 'white', margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>🛒 Your Cart</h2>
          <button onClick={() => { clearState(); onClose(); }} style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}>✕</button>
        </div>

        <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '0 0 16px 0' }} />

        {cart.length === 0 ? (
          <p style={{ color: '#aaa', textAlign: 'center', padding: '30px 0' }}>Your cart is empty</p>
        ) : (
          <>
            <div style={{ flex: 1, overflow: 'auto', padding: '8px 0' }}>
              {cart.map((item) => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <img src={item.image} alt={item.name} style={{ width: '56px', height: '56px', borderRadius: '8px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ color: 'white', fontWeight: 600, fontSize: '1rem' }}>{item.name}</div>
                    <div style={{ color: 'white', fontWeight: 500, fontSize: '0.95rem' }}>₹{item.price}</div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#ff3044', cursor: 'pointer', fontSize: '1.2rem' }}>🗑️</button>
                </div>
              ))}
            </div>

            <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '16px 0' }} />

            <div style={{ marginTop: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <span style={{ color: 'white', fontSize: '1.25rem', fontWeight: 600 }}>Total:</span>
                <span style={{ color: 'white', fontSize: '1.25rem', fontWeight: 700 }}>₹{total}</span>
              </div>
              <button
                onClick={handlePayment}
                disabled={loading || cart.length === 0}
                style={{ width: '100%', padding: '14px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '10px', fontSize: '1rem', fontWeight: 600, cursor: loading || cart.length === 0 ? 'default' : 'pointer', opacity: loading || cart.length === 0 ? 0.6 : 1 }}
              >
                {loading ? `⏳ ${statusText || 'Processing...'}` : '🔒 Proceed to Checkout'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
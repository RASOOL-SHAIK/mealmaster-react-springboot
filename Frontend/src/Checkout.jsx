import React, { useState } from 'react';
import {
  Box, Typography, IconButton, Divider, Button, List, ListItem, ListItemAvatar, Avatar, ListItemText, CircularProgress,
} from '@mui/material';
import { Close } from '@mui/icons-material';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY_ID;

function Checkout({ open, cart, total, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handlePayment = async () => {
    setLoading(true);

    try {
      // ✅ CHANGED: URL is now /order
      const response = await fetch(`${API_BASE_URL}/api/payments/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }, // Added headers
        body: JSON.stringify({ // Added body
          amount: total,
          currency: 'INR',
          items: cart.map(item => ({ mealId: item.id, mealName: item.name, mealThumb: item.image, quantity: 1, price: item.price })),
        }),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Order creation failed');
      }
      
      const orderData = await response.json(); // Clean JSON parsing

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
          
          // ✅ FIXED: Added verification logic here!
          handler: async function (response) {
            try {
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
                onSuccess({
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
                setLoading(false);
              }
            } catch (err) {
              alert('❌ Could not verify payment.');
              setLoading(false);
            }
          },
          
          modal: { ondismiss: function() { setLoading(false); alert('❌ Payment was cancelled.'); } }
        };
        
        const rzp = new Razorpay(options);
        rzp.on('payment.failed', function (response) {
          alert(`❌ Payment Failed: ${response.error.description}`);
          setLoading(false);
        });

        rzp.open();
        setLoading(false);
      };
      
      document.body.appendChild(script);
      
    } catch (error) {
      alert('❌ Failed to initiate payment: ' + error.message);
      setLoading(false);
    }
  };

  return (
    <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', animation: 'fadeIn 0.3s ease' }} onClick={onClose}>
      <Box sx={{ backgroundColor: '#212529', maxWidth: '600px', width: '100%', maxHeight: '90vh', borderRadius: '16px', padding: '32px', boxShadow: '0 20px 60px rgba(0,0,0,0.8)', overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative', border: '1px solid rgba(255,255,255,0.1)' }} onClick={(e) => e.stopPropagation()}>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>Order Summary</Typography>
          <IconButton onClick={onClose} sx={{ color: 'white' }}><Close /></IconButton>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

        <List sx={{ flexGrow: 1, overflow: 'auto', py: 2 }}>
          {cart.map((item) => (
            <ListItem key={item.id} sx={{ px: 0, py: 1.5 }}>
              <ListItemAvatar sx={{ minWidth: '60px' }}>
                <Avatar src={item.image} variant="rounded" sx={{ width: 56, height: 56, borderRadius: '8px' }} />
              </ListItemAvatar>
              <ListItemText primary={item.name} secondary={`₹${item.price}`} primaryTypographyProps={{ color: 'white', fontWeight: 600, fontSize: '1rem' }} secondaryTypographyProps={{ color: 'white', fontWeight: 500, fontSize: '0.95rem' }} />
            </ListItem>
          ))}
        </List>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />

        <Box sx={{ mt: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>Total Amount</Typography>
            <Typography variant="h6" sx={{ color: '#ff3044', fontWeight: 700 }}>₹{total}</Typography>
          </Box>

          <Button variant="contained" fullWidth size="large" onClick={handlePayment} disabled={loading} sx={{ bgcolor: '#ff3044', '&:hover': { bgcolor: '#e02b3a' }, py: 1.5, fontSize: '1rem', fontWeight: 600, borderRadius: '10px', textTransform: 'none' }}>
            {loading ? <CircularProgress size={24} sx={{ color: 'white' }} /> : <><i className="fas fa-lock me-2"></i> Pay Now</>}
          </Button>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', textAlign: 'center', mt: 1 }}>Secured by Razorpay</Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default Checkout;
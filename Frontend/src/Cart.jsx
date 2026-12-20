

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
// const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY_ID;


// // import React, { useState } from 'react';

// // function Cart({ open, cart, total, onClose, removeFromCart, onPaymentSuccess }) {
// //   const [loading, setLoading] = useState(false);

// //   if (!open) return null;

// //   const handlePayment = async () => {
// //     if (cart.length === 0) {
// //       alert('Your cart is empty!');
// //       return;
// //     }

// //     setLoading(true);

// //     try {
// //       // 1. Create order on backend
// //       const response = await fetch(
// //         `http://localhost:8080/api/payments/create-order?amount=${total}&currency=INR`,
// //         { method: 'POST' }
// //       );
      
// //       if (!response.ok) {
// //         const error = await response.json();
// //         throw new Error(error.error || 'Order creation failed');
// //       }
      
// //       const order = await response.json();
// //       let orderData = typeof order === 'string' ? JSON.parse(order) : order;

// //       // 2. Load Razorpay SDK
// //       const script = document.createElement('script');
// //       script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      
// //       script.onload = () => {
// //         const options = {
// //           key: "rzp_test_T8Cgte4Vl4dTFF", // Your Test Key
// //           amount: orderData.amount,
// //           currency: orderData.currency,
// //           name: "MealMaster",
// //           description: `Payment for ${cart.length} item(s)`,
// //           order_id: orderData.id,
// //           locale: "en",
          
// //           // Enable all payment methods
// //           method: {
// //             upi: true,
// //             card: true,
// //             netbanking: true,
// //             wallet: true,
// //             paylater: true
// //           },
          
// //           prefill: {
// //             name: "John Doe",
// //             email: "john@example.com",
// //             contact: "9999999999"
// //           },
// //           theme: {
// //             color: "#ff3044"
// //           },
          
// //           // ========== SUCCESS HANDLER (NO BACKEND VERIFICATION) ==========
// //           handler: function (response) {
// //             console.log("Payment Success:", response);
// //             alert('✅ Payment Successful! Thank you for your order.');
// //             onPaymentSuccess(); // Clears cart and shows success screen
// //           },
          
// //           // ========== CANCEL HANDLER ==========
// //           modal: {
// //             ondismiss: function() {
// //               setLoading(false);
// //               alert('❌ Payment was cancelled.');
// //             }
// //           }
// //         };
        
// //         const rzp = new Razorpay(options);
        
// //         // ========== FAILURE HANDLER (e.g., Card Declined) ==========
// //         rzp.on('payment.failed', function (response) {
// //           console.error("Payment Failed:", response.error);
// //           alert(`❌ Payment Failed: ${response.error.description}`);
// //           setLoading(false);
// //         });

// //         rzp.open();
// //         setLoading(false);
// //       };
      
// //       document.body.appendChild(script);
      
// //     } catch (error) {
// //       console.error('Payment error:', error);
// //       alert('❌ Failed to initiate payment: ' + error.message);
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div
// //       style={{
// //         position: 'fixed',
// //         top: 0,
// //         left: 0,
// //         right: 0,
// //         bottom: 0,
// //         backgroundColor: 'rgba(0, 0, 0, 0.85)',
// //         backdropFilter: 'blur(8px)',
// //         zIndex: 9999,
// //         display: 'flex',
// //         justifyContent: 'center',
// //         alignItems: 'center',
// //         padding: '20px',
// //       }}
// //       onClick={onClose}
// //     >
// //       <div
// //         style={{
// //           backgroundColor: '#212529',
// //           maxWidth: '600px',
// //           width: '100%',
// //           maxHeight: '90vh',
// //           borderRadius: '16px',
// //           padding: '32px',
// //           boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
// //           overflow: 'hidden',
// //           display: 'flex',
// //           flexDirection: 'column',
// //           position: 'relative',
// //           border: '1px solid rgba(255,255,255,0.1)',
// //         }}
// //         onClick={(e) => e.stopPropagation()}
// //       >
// //         {/* Header */}
// //         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
// //           <h2 style={{ color: 'white', margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>🛒 Your Cart</h2>
// //           <button
// //             onClick={onClose}
// //             style={{
// //               background: 'none',
// //               border: 'none',
// //               color: 'white',
// //               fontSize: '1.5rem',
// //               cursor: 'pointer',
// //               padding: '4px 8px',
// //             }}
// //           >
// //             ✕
// //           </button>
// //         </div>

// //         <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '0 0 16px 0' }} />

// //         {cart.length === 0 ? (
// //           <p style={{ color: '#aaa', textAlign: 'center', padding: '30px 0' }}>Your cart is empty</p>
// //         ) : (
// //           <>
// //             <div style={{ flex: 1, overflow: 'auto', padding: '8px 0' }}>
// //               {cart.map((item) => (
// //                 <div
// //                   key={item.id}
// //                   style={{
// //                     display: 'flex',
// //                     alignItems: 'center',
// //                     gap: '16px',
// //                     padding: '12px 0',
// //                     borderBottom: '1px solid rgba(255,255,255,0.05)',
// //                   }}
// //                 >
// //                   <img
// //                     src={item.image}
// //                     alt={item.name}
// //                     style={{
// //                       width: '56px',
// //                       height: '56px',
// //                       borderRadius: '8px',
// //                       objectFit: 'cover',
// //                     }}
// //                   />
// //                   <div style={{ flex: 1 }}>
// //                     <div style={{ color: 'white', fontWeight: 600, fontSize: '1rem' }}>{item.name}</div>
// //                     <div style={{ color: 'white', fontWeight: 500, fontSize: '0.95rem' }}>₹{item.price}</div>
// //                   </div>
// //                   <button
// //                     onClick={() => removeFromCart(item.id)}
// //                     style={{
// //                       background: 'none',
// //                       border: 'none',
// //                       color: '#ff3044',
// //                       cursor: 'pointer',
// //                       fontSize: '1.2rem',
// //                       padding: '4px 8px',
// //                       transition: 'all 0.2s ease',
// //                     }}
// //                     onMouseEnter={(e) => {
// //                       e.target.style.transform = 'scale(1.2)';
// //                     }}
// //                     onMouseLeave={(e) => {
// //                       e.target.style.transform = 'scale(1)';
// //                     }}
// //                   >
// //                     🗑️
// //                   </button>
// //                 </div>
// //               ))}
// //             </div>

// //             <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '16px 0' }} />

// //             <div style={{ marginTop: '16px' }}>
// //               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
// //                 <span style={{ color: 'white', fontSize: '1.25rem', fontWeight: 600 }}>Total:</span>
// //                 <span style={{ color: 'white', fontSize: '1.25rem', fontWeight: 700 }}>₹{total}</span>
// //               </div>

// //               <button
// //                 onClick={handlePayment}
// //                 disabled={loading || cart.length === 0}
// //                 style={{
// //                   width: '100%',
// //                   padding: '14px',
// //                   backgroundColor: '#28a745',
// //                   color: 'white',
// //                   border: 'none',
// //                   borderRadius: '10px',
// //                   fontSize: '1rem',
// //                   fontWeight: 600,
// //                   cursor: loading || cart.length === 0 ? 'default' : 'pointer',
// //                   opacity: loading || cart.length === 0 ? 0.6 : 1,
// //                   transition: 'all 0.3s ease',
// //                 }}
// //                 onMouseEnter={(e) => {
// //                   if (!loading && cart.length > 0) {
// //                     e.target.style.backgroundColor = '#218838';
// //                   }
// //                 }}
// //                 onMouseLeave={(e) => {
// //                   if (!loading && cart.length > 0) {
// //                     e.target.style.backgroundColor = '#28a745';
// //                   }
// //                 }}
// //               >
// //                 {loading ? '⏳ Processing...' : '🔒 Proceed to Checkout'}
// //               </button>

// //               {/* Secured by Razorpay */}
// //               <p style={{ 
// //                 color: 'rgba(255,255,255,0.7)', 
// //                 textAlign: 'center', 
// //                 marginTop: '8px', 
// //                 fontSize: '0.75rem',
// //                 display: 'flex',
// //                 alignItems: 'center',
// //                 justifyContent: 'center',
// //                 gap: '6px',
// //               }}>
// //                 <span style={{ fontSize: '0.9rem' }}>🔒</span>
// //                 Secured by Razorpay
// //               </p>
// //             </div>
// //           </>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // export default Cart;














// import React, { useState } from 'react';

// function Cart({ open, cart, total, onClose, removeFromCart, onPaymentSuccess }) {
//   const [loading, setLoading] = useState(false);

//   if (!open) return null;

//   // ========== PAYMENT HANDLER ==========
//   const handlePayment = async () => {
//     if (cart.length === 0) {
//       alert('Your cart is empty!');
//       return;
//     }

//     setLoading(true);

//     try {
//       // ========== 1. CREATE ORDER ON BACKEND (with items) ==========
//       const response = await fetch(
//         'http://localhost:8080/api/payments/create-order',
//         {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({
//             amount: total,
//             currency: 'INR',
//             items: cart.map(item => ({
//               mealId: item.id,
//               mealName: item.name,
//               mealThumb: item.image,
//               quantity: 1,
//               price: item.price,
//             })),
//           }),
//         }
//       );

//       if (!response.ok) {
//         const error = await response.json();
//         throw new Error(error.error || 'Order creation failed');
//       }

//       const orderData = await response.json();
//       console.log('Order created:', orderData);

//       // ========== 2. LOAD RAZORPAY SDK ==========
//       const script = document.createElement('script');
//       script.src = 'https://checkout.razorpay.com/v1/checkout.js';

//       script.onload = () => {
//         const options = {
//           key: "rzp_test_T8Cgte4Vl4dTFF", // Your Test Key
//           amount: orderData.amount,        // paise
//           currency: orderData.currency,
//           name: "MealMaster",
//           description: `Payment for ${cart.length} item(s)`,
//           order_id: orderData.id,          // Razorpay order id
//           locale: "en",

//           // Enable payment methods
//           method: {
//             upi: true,
//             card: true,
//             netbanking: true,
//             wallet: true,
//             paylater: true
//           },

//           prefill: {
//             name: "John Doe",
//             email: "john@example.com",
//             contact: "9999999999"
//           },
//           theme: { color: "#ff3044" },

//           // ========== 3. SUCCESS HANDLER — VERIFY WITH BACKEND ==========
//           handler: async function (response) {
//             console.log("Razorpay success:", response);

//             try {
//               const verifyRes = await fetch(
//                 'http://localhost:8080/api/payments/verify-payment',
//                 {
//                   method: 'POST',
//                   headers: { 'Content-Type': 'application/json' },
//                   body: JSON.stringify({
//                     razorpayOrderId: response.razorpay_order_id,
//                     razorpayPaymentId: response.razorpay_payment_id,
//                     razorpaySignature: response.razorpay_signature,
//                   }),
//                 }
//               );

//               const data = await verifyRes.json();
//               console.log('Verify response:', data);

//               if (data.success) {
//                 alert('✅ Payment verified & successful!');
//                 onPaymentSuccess(); // clear cart + show success screen
//               } else {
//                 alert('❌ Payment verification failed: ' + (data.error || 'Unknown error'));
//               }
//             } catch (err) {
//               console.error('Verify error:', err);
//               alert('❌ Could not verify payment. Check console.');
//             }
//           },

//           // ========== CANCEL HANDLER ==========
//           modal: {
//             ondismiss: function () {
//               setLoading(false);
//               alert('❌ Payment was cancelled.');
//             }
//           }
//         };

//         const rzp = new Razorpay(options);

//         // ========== PAYMENT FAILED HANDLER ==========
//         rzp.on('payment.failed', function (response) {
//           console.error("Payment Failed:", response.error);
//           alert(`❌ Payment Failed: ${response.error.description}`);
//           setLoading(false);
//         });

//         rzp.open();
//         setLoading(false);
//       };

//       document.body.appendChild(script);

//     } catch (error) {
//       console.error('Payment error:', error);
//       alert('❌ Failed to initiate payment: ' + error.message);
//       setLoading(false);
//     }
//   };

//   // ========== UI ==========
//   return (
//     <div
//       style={{
//         position: 'fixed',
//         top: 0,
//         left: 0,
//         right: 0,
//         bottom: 0,
//         backgroundColor: 'rgba(0, 0, 0, 0.85)',
//         backdropFilter: 'blur(8px)',
//         zIndex: 9999,
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         padding: '20px',
//       }}
//       onClick={onClose}
//     >
//       <div
//         style={{
//           backgroundColor: '#212529',
//           maxWidth: '600px',
//           width: '100%',
//           maxHeight: '90vh',
//           borderRadius: '16px',
//           padding: '32px',
//           boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
//           overflow: 'hidden',
//           display: 'flex',
//           flexDirection: 'column',
//           position: 'relative',
//           border: '1px solid rgba(255,255,255,0.1)',
//         }}
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* ===== HEADER ===== */}
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
//           <h2 style={{ color: 'white', margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>🛒 Your Cart</h2>
//           <button
//             onClick={onClose}
//             style={{
//               background: 'none',
//               border: 'none',
//               color: 'white',
//               fontSize: '1.5rem',
//               cursor: 'pointer',
//               padding: '4px 8px',
//             }}
//           >
//             ✕
//           </button>
//         </div>

//         <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '0 0 16px 0' }} />

//         {cart.length === 0 ? (
//           <p style={{ color: '#aaa', textAlign: 'center', padding: '30px 0' }}>Your cart is empty</p>
//         ) : (
//           <>
//             {/* ===== CART ITEMS ===== */}
//             <div style={{ flex: 1, overflow: 'auto', padding: '8px 0' }}>
//               {cart.map((item) => (
//                 <div
//                   key={item.id}
//                   style={{
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '16px',
//                     padding: '12px 0',
//                     borderBottom: '1px solid rgba(255,255,255,0.05)',
//                   }}
//                 >
//                   <img
//                     src={item.image}
//                     alt={item.name}
//                     style={{
//                       width: '56px',
//                       height: '56px',
//                       borderRadius: '8px',
//                       objectFit: 'cover',
//                     }}
//                   />
//                   <div style={{ flex: 1 }}>
//                     <div style={{ color: 'white', fontWeight: 600, fontSize: '1rem' }}>{item.name}</div>
//                     <div style={{ color: 'white', fontWeight: 500, fontSize: '0.95rem' }}>₹{item.price}</div>
//                   </div>
//                   <button
//                     onClick={() => removeFromCart(item.id)}
//                     style={{
//                       background: 'none',
//                       border: 'none',
//                       color: '#ff3044',
//                       cursor: 'pointer',
//                       fontSize: '1.2rem',
//                       padding: '4px 8px',
//                       transition: 'all 0.2s ease',
//                     }}
//                     onMouseEnter={(e) => { e.target.style.transform = 'scale(1.2)'; }}
//                     onMouseLeave={(e) => { e.target.style.transform = 'scale(1)'; }}
//                   >
//                     🗑️
//                   </button>
//                 </div>
//               ))}
//             </div>

//             <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '16px 0' }} />

//             {/* ===== TOTAL + PAY ===== */}
//             <div style={{ marginTop: '16px' }}>
//               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
//                 <span style={{ color: 'white', fontSize: '1.25rem', fontWeight: 600 }}>Total:</span>
//                 <span style={{ color: 'white', fontSize: '1.25rem', fontWeight: 700 }}>₹{total}</span>
//               </div>

//               <button
//                 onClick={handlePayment}
//                 disabled={loading || cart.length === 0}
//                 style={{
//                   width: '100%',
//                   padding: '14px',
//                   backgroundColor: '#28a745',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '10px',
//                   fontSize: '1rem',
//                   fontWeight: 600,
//                   cursor: loading || cart.length === 0 ? 'default' : 'pointer',
//                   opacity: loading || cart.length === 0 ? 0.6 : 1,
//                   transition: 'all 0.3s ease',
//                 }}
//                 onMouseEnter={(e) => {
//                   if (!loading && cart.length > 0) e.target.style.backgroundColor = '#218838';
//                 }}
//                 onMouseLeave={(e) => {
//                   if (!loading && cart.length > 0) e.target.style.backgroundColor = '#28a745';
//                 }}
//               >
//                 {loading ? '⏳ Processing...' : '🔒 Proceed to Checkout'}
//               </button>

//               <p style={{
//                 color: 'rgba(255,255,255,0.7)',
//                 textAlign: 'center',
//                 marginTop: '8px',
//                 fontSize: '0.75rem',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 gap: '6px',
//               }}>
//                 <span style={{ fontSize: '0.9rem' }}>🔒</span>
//                 Secured by Razorpay
//               </p>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Cart;




const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY_ID;

import React, { useState } from 'react';

function Cart({ open, cart, total, onClose, removeFromCart, onPaymentSuccess }) {
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handlePayment = async () => {
    if (cart.length === 0) { alert('Your cart is empty!'); return; }
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/payments/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total,
          currency: 'INR',
          items: cart.map(item => ({ mealId: item.id, mealName: item.name, mealThumb: item.image, quantity: 1, price: item.price })),
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Order creation failed');
      }

      const orderData = await response.json();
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
            }
          },
          
          // ✅ UPDATED: Tell backend to mark as FAILED if user closes the popup
          modal: { 
            ondismiss: async function() { 
              setLoading(false); 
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
        
        // ✅ UPDATED: Tell backend to mark as FAILED if bank declines the card
        rzp.on('payment.failed', async function (response) {
          alert(`❌ Payment Failed: ${response.error.description}`);
          setLoading(false);

          await fetch(`${API_BASE_URL}/api/payments/order/fail`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ razorpayOrderId: orderData.id }),
          });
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
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }} onClick={onClose}>
      <div style={{ backgroundColor: '#212529', maxWidth: '600px', width: '100%', maxHeight: '90vh', borderRadius: '16px', padding: '32px', boxShadow: '0 20px 60px rgba(0,0,0,0.8)', display: 'flex', flexDirection: 'column' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ color: 'white', margin: 0, fontSize: '1.5rem', fontWeight: 700 }}>🛒 Your Cart</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}>✕</button>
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
              <button onClick={handlePayment} disabled={loading || cart.length === 0} style={{ width: '100%', padding: '14px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '10px', fontSize: '1rem', fontWeight: 600, cursor: loading || cart.length === 0 ? 'default' : 'pointer', opacity: loading || cart.length === 0 ? 0.6 : 1 }}>
                {loading ? '⏳ Processing...' : '🔒 Proceed to Checkout'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
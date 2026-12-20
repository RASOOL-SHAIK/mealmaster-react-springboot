// import React from 'react';
// import { Box, Typography, Button, Paper } from '@mui/material';
// import { CheckCircle } from '@mui/icons-material';

// function PaymentSuccess({ onContinue }) {
//   return (
//     <Paper 
//       sx={{ 
//         p: 5, 
//         textAlign: 'center', 
//         maxWidth: 500, 
//         mx: 'auto', 
//         mt: 8,
//         bgcolor: '#1e4620',
//         color: 'white'
//       }}
//     >
//       <CheckCircle sx={{ fontSize: 80, color: '#28a745', mb: 2 }} />
//       <Typography variant="h4" gutterBottom>
//         🎉 Thank you for your order!
//       </Typography>
//       <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
//         Your payment was successful.
//       </Typography>
//       <Button
//         variant="contained"
//         onClick={onContinue}
//         sx={{
//           bgcolor: '#ff3044',
//           '&:hover': { bgcolor: '#e02b3a' },
//         }}
//       >
//         Continue Shopping
//       </Button>
//     </Paper>
//   );
// }

// export default PaymentSuccess;










import React from 'react';
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableRow } from '@mui/material';
import { CheckCircle, VerifiedUser } from '@mui/icons-material';

function PaymentSuccess({ receipt, onContinue }) {
  if (!receipt) return null;

  // 🛠️ THE FIX: Safely parse the timestamp
  let formattedDate = 'N/A';
  let formattedTime = 'N/A';

  if (receipt.timestamp) {
    // Force it to be a number (in case Java sent it as a String)
    const numericTimestamp = parseInt(receipt.timestamp, 10);
    const dateObj = new Date(numericTimestamp);
    
    if (!isNaN(dateObj.getTime())) {
      formattedDate = dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      formattedTime = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    }
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 8, mb: 4, px: 2 }}>
      <Paper elevation={3} sx={{ maxWidth: 650, width: '100%', borderRadius: '16px', overflow: 'hidden' }}>
        
        <Box sx={{ p: 4, display: 'flex', alignItems: 'center', gap: 3, borderBottom: '1px solid #eee' }}>
          <CheckCircle sx={{ fontSize: 70, color: '#4caf50' }} />
          <Box>
            <Typography variant="h4" fontWeight={700} color="#212529">Payment Successful!</Typography>
            <Typography variant="body1" color="text.secondary">Your payment is verified and order is confirmed.</Typography>
          </Box>
        </Box>

        <Box sx={{ px: 4, mt: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, bgcolor: '#e8f5e9', p: 2, borderRadius: '8px', border: '1px solid #c8e6c9' }}>
            <VerifiedUser sx={{ color: '#2e7d32', fontSize: 30 }} />
            <Box>
              <Typography variant="subtitle1" fontWeight={700} color="#2e7d32">Verified by Razorpay</Typography>
              <Typography variant="body2" color="#1b5e20">Payment signature validated (Authentic Payment)</Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ p: 4 }}>
          <Typography variant="h6" fontWeight={600} mb={2}>Payment Details</Typography>
          <TableContainer sx={{ border: '1px solid #eee', borderRadius: '8px' }}>
            <Table size="small">
              <TableBody>
                <TableRow><TableCell sx={{ color: 'text.secondary', width: '40%' }}>Order ID</TableCell><TableCell sx={{ fontFamily: 'monospace' }}>{receipt.orderId}</TableCell></TableRow>
                <TableRow><TableCell sx={{ color: 'text.secondary' }}>Payment ID</TableCell><TableCell sx={{ fontFamily: 'monospace' }}>{receipt.paymentId}</TableCell></TableRow>
                <TableRow><TableCell sx={{ color: 'text.secondary' }}>Amount</TableCell><TableCell sx={{ fontWeight: 600 }}>₹{receipt.amount}</TableCell></TableRow>
                <TableRow><TableCell sx={{ color: 'text.secondary' }}>Status</TableCell><TableCell><Box sx={{ display: 'inline-flex', alignItems: 'center', color: '#2e7d32', fontWeight: 600, gap: 0.5 }}><CheckCircle fontSize="small" /> Paid & Verified</Box></TableCell></TableRow>
                <TableRow><TableCell sx={{ color: 'text.secondary' }}>Method</TableCell><TableCell sx={{ fontWeight: 500 }}>{receipt.method}</TableCell></TableRow>
                <TableRow><TableCell sx={{ color: 'text.secondary' }}>Date & Time</TableCell><TableCell>{formattedDate}, {formattedTime}</TableCell></TableRow>
                <TableRow><TableCell sx={{ color: 'text.secondary' }}>Signature</TableCell><TableCell sx={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'text.secondary', wordBreak: 'break-all' }}>{receipt.signature ? receipt.signature.substring(0, 25) + '...' : 'N/A'}</TableCell></TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

        <Box sx={{ p: 4, pt: 0, display: 'flex', justifyContent: 'center' }}>
          <Button variant="contained" onClick={onContinue} sx={{ bgcolor: '#28a745', '&:hover': { bgcolor: '#218838' }, px: 4, py: 1.5, fontWeight: 600 }}>Continue Shopping</Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default PaymentSuccess;
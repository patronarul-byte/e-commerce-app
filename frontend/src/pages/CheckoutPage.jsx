import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, Paper, TextField, Button, MenuItem, Grid, Divider, Alert,
} from '@mui/material';
import { useGetCartQuery } from '../features/cart/cartApi';
import { useCheckoutMutation } from '../features/orders/orderApi';
import Loader from '../components/Loader';

export default function CheckoutPage() {
  const { data, isLoading } = useGetCartQuery();
  const [checkout, { isLoading: placing, error }] = useCheckoutMutation();
  const [form, setForm] = useState({ shippingAddress: '', paymentMethod: 'cod' });
  const navigate = useNavigate();

  if (isLoading) return <Loader />;
  const cart = data?.data;

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await checkout(form).unwrap();
      navigate('/orders', { state: { placed: res.data.id } });
    } catch {
      /* shown via error */
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Checkout</Typography>
      <Grid container spacing={4}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3 }}>
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error?.data?.message || 'Checkout failed'}
              </Alert>
            )}
            <form onSubmit={onSubmit}>
              <TextField
                fullWidth multiline rows={3} label="Shipping address" required
                value={form.shippingAddress}
                onChange={(e) => setForm({ ...form, shippingAddress: e.target.value })}
                sx={{ mb: 2 }}
                helperText="At least 10 characters"
              />
              <TextField
                select fullWidth label="Payment method"
                value={form.paymentMethod}
                onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                sx={{ mb: 2 }}
              >
                <MenuItem value="cod">Cash on Delivery</MenuItem>
                <MenuItem value="card">Card (mock)</MenuItem>
              </TextField>
              <Button type="submit" variant="contained" size="large" disabled={placing}>
                {placing ? 'Placing order…' : 'Place order'}
              </Button>
            </form>
          </Paper>
        </Grid>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Order summary</Typography>
            <Divider sx={{ mb: 2 }} />
            {cart?.items?.map((i) => (
              <Box key={i.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">{i.name} × {i.quantity}</Typography>
                <Typography variant="body2">${i.subtotal.toFixed(2)}</Typography>
              </Box>
            ))}
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6">Total</Typography>
              <Typography variant="h6">${cart?.total?.toFixed(2) ?? '0.00'}</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

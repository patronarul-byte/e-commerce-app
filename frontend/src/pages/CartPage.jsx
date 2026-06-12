import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, Paper, Table, TableBody, TableCell, TableHead, TableRow,
  IconButton, Button, TextField, Stack,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import {
  useGetCartQuery, useUpdateCartItemMutation, useRemoveCartItemMutation, useClearCartMutation,
} from '../features/cart/cartApi';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function CartPage() {
  const { data, isLoading, error } = useGetCartQuery();
  const [updateItem] = useUpdateCartItemMutation();
  const [removeItem] = useRemoveCartItemMutation();
  const [clearCart] = useClearCartMutation();
  const navigate = useNavigate();

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;

  const cart = data?.data;
  const items = cart?.items || [];

  if (items.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', mt: 6 }}>
        <Typography variant="h6" gutterBottom>Your cart is empty</Typography>
        <Button variant="contained" onClick={() => navigate('/products')}>
          Browse products
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Shopping Cart</Typography>
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="center">Qty</TableCell>
              <TableCell align="right">Subtotal</TableCell>
              <TableCell align="right" />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell align="right">${item.price.toFixed(2)}</TableCell>
                <TableCell align="center">
                  <TextField
                    type="number" size="small" value={item.quantity}
                    inputProps={{ min: 1, style: { width: 60 } }}
                    onChange={(e) =>
                      updateItem({
                        productId: item.productId,
                        quantity: Math.max(1, Number(e.target.value)),
                      })
                    }
                  />
                </TableCell>
                <TableCell align="right">${item.subtotal.toFixed(2)}</TableCell>
                <TableCell align="right">
                  <IconButton color="error" onClick={() => removeItem(item.productId)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Stack
        direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 3 }}
      >
        <Button color="inherit" onClick={() => clearCart()}>Clear cart</Button>
        <Box sx={{ textAlign: 'right' }}>
          <Typography variant="h6">Total: ${cart.total.toFixed(2)}</Typography>
          <Button
            variant="contained" size="large" sx={{ mt: 1 }}
            onClick={() => navigate('/checkout')}
          >
            Proceed to checkout
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}

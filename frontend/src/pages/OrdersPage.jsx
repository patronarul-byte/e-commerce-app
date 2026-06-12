import {
  Box, Typography, Accordion, AccordionSummary, AccordionDetails, Chip, Table,
  TableBody, TableCell, TableHead, TableRow,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useGetOrdersQuery } from '../features/orders/orderApi';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const statusColor = {
  pending: 'warning', paid: 'info', shipped: 'primary',
  delivered: 'success', cancelled: 'error',
};

export default function OrdersPage() {
  const { data, isLoading, error } = useGetOrdersQuery();

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;

  const orders = data?.data || [];

  if (orders.length === 0) {
    return <Typography sx={{ mt: 4 }}>You have no orders yet.</Typography>;
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>My Orders</Typography>
      {orders.map((order) => (
        <Accordion key={order.id}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
              <Typography sx={{ fontWeight: 600 }}>Order #{order.id}</Typography>
              <Chip label={order.status} size="small" color={statusColor[order.status]} />
              <Typography sx={{ ml: 'auto' }}>
                ${Number(order.totalAmount).toFixed(2)}
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Shipping: {order.shippingAddress} · Payment: {order.paymentMethod}
            </Typography>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Product</TableCell>
                  <TableCell align="right">Price</TableCell>
                  <TableCell align="center">Qty</TableCell>
                  <TableCell align="right">Subtotal</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {order.items?.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.productName}</TableCell>
                    <TableCell align="right">${Number(item.price).toFixed(2)}</TableCell>
                    <TableCell align="center">{item.quantity}</TableCell>
                    <TableCell align="right">
                      ${(Number(item.price) * item.quantity).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}

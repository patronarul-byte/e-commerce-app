import { useParams, useNavigate } from 'react-router-dom';
import {
  Grid, Box, Typography, Button, Chip, Paper, Divider,
} from '@mui/material';
import { useSelector } from 'react-redux';
import { useGetProductQuery } from '../features/products/productApi';
import { useAddToCartMutation } from '../features/cart/cartApi';
import { selectIsAuthenticated } from '../features/auth/authSlice';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, error } = useGetProductQuery(id);
  const [addToCart, { isLoading: adding }] = useAddToCartMutation();
  const isAuth = useSelector(selectIsAuthenticated);

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage error={error} />;

  const product = data?.data;
  if (!product) return null;

  const handleAdd = async () => {
    if (!isAuth) return navigate('/login');
    await addToCart({ productId: product.id, quantity: 1 });
    navigate('/cart');
  };

  return (
    <Paper sx={{ p: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <Box
            component="img"
            src={product.imageUrl || 'https://via.placeholder.com/500'}
            alt={product.name}
            sx={{ width: '100%', borderRadius: 2 }}
          />
        </Grid>
        <Grid item xs={12} md={7}>
          <Typography variant="h4" gutterBottom>{product.name}</Typography>
          {product.category && (
            <Chip label={product.category.name} sx={{ mb: 2 }} />
          )}
          <Typography variant="h5" color="primary" gutterBottom>
            ${Number(product.price).toFixed(2)}
          </Typography>
          <Divider sx={{ my: 2 }} />
          <Typography color="text.secondary" paragraph>
            {product.description || 'No description available.'}
          </Typography>
          <Typography variant="body2" sx={{ mb: 3 }}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </Typography>
          <Button
            variant="contained" size="large"
            disabled={product.stock <= 0 || adding}
            onClick={handleAdd}
          >
            {adding ? 'Adding…' : 'Add to cart'}
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}

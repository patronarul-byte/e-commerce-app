import { useState } from 'react';
import {
  Grid, Box, TextField, MenuItem, Typography, Pagination, Stack,
} from '@mui/material';
import { useGetProductsQuery } from '../features/products/productApi';
import { useGetCategoriesQuery } from '../features/products/categoryApi';
import { useAddToCartMutation } from '../features/cart/cartApi';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectIsAuthenticated } from '../features/auth/authSlice';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function ProductsPage() {
  const [filters, setFilters] = useState({ search: '', categoryId: '', sort: 'newest', page: 1 });
  const { data, isLoading, error } = useGetProductsQuery({ ...filters, limit: 8 });
  const { data: categories } = useGetCategoriesQuery();
  const [addToCart] = useAddToCartMutation();
  const isAuth = useSelector(selectIsAuthenticated);
  const navigate = useNavigate();

  const onFilter = (key) => (e) =>
    setFilters({ ...filters, [key]: e.target.value, page: 1 });

  const handleAdd = async (product) => {
    if (!isAuth) return navigate('/login');
    await addToCart({ productId: product.id, quantity: 1 });
  };

  const meta = data?.meta;

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Products</Typography>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          label="Search" size="small" value={filters.search}
          onChange={onFilter('search')} sx={{ flex: 1 }}
        />
        <TextField
          select label="Category" size="small" value={filters.categoryId}
          onChange={onFilter('categoryId')} sx={{ minWidth: 160 }}
        >
          <MenuItem value="">All</MenuItem>
          {categories?.data?.map((c) => (
            <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>
          ))}
        </TextField>
        <TextField
          select label="Sort" size="small" value={filters.sort}
          onChange={onFilter('sort')} sx={{ minWidth: 160 }}
        >
          <MenuItem value="newest">Newest</MenuItem>
          <MenuItem value="price">Price: Low to High</MenuItem>
          <MenuItem value="-price">Price: High to Low</MenuItem>
          <MenuItem value="name">Name: A-Z</MenuItem>
        </TextField>
      </Stack>

      {isLoading && <Loader />}
      {error && <ErrorMessage error={error} />}

      <Grid container spacing={3}>
        {data?.data?.map((product) => (
          <Grid item xs={12} sm={6} md={3} key={product.id}>
            <ProductCard product={product} onAdd={handleAdd} />
          </Grid>
        ))}
      </Grid>

      {data?.data?.length === 0 && (
        <Typography color="text.secondary" sx={{ mt: 4 }}>No products found.</Typography>
      )}

      {meta && meta.totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={meta.totalPages}
            page={filters.page}
            onChange={(_, page) => setFilters({ ...filters, page })}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
}

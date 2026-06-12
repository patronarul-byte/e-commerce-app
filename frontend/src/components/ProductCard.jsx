import { Link as RouterLink } from 'react-router-dom';
import {
  Card, CardMedia, CardContent, CardActions, Typography, Button, Box, Chip,
} from '@mui/material';

export default function ProductCard({ product, onAdd }) {
  const outOfStock = product.stock <= 0;
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="180"
        image={product.imageUrl || 'https://via.placeholder.com/400'}
        alt={product.name}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom noWrap>
          {product.name}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6" color="primary">
            ${Number(product.price).toFixed(2)}
          </Typography>
          {outOfStock ? (
            <Chip label="Out of stock" size="small" color="error" />
          ) : (
            <Chip label={`${product.stock} in stock`} size="small" variant="outlined" />
          )}
        </Box>
      </CardContent>
      <CardActions sx={{ p: 2, pt: 0, gap: 1 }}>
        <Button component={RouterLink} to={`/products/${product.id}`} size="small">
          Details
        </Button>
        <Button
          variant="contained"
          size="small"
          disabled={outOfStock}
          onClick={() => onAdd?.(product)}
          sx={{ ml: 'auto' }}
        >
          Add to cart
        </Button>
      </CardActions>
    </Card>
  );
}

import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <Box sx={{ textAlign: 'center', mt: 10 }}>
      <Typography variant="h2" color="primary">404</Typography>
      <Typography variant="h6" gutterBottom>Page not found</Typography>
      <Button variant="contained" onClick={() => navigate('/')}>Go home</Button>
    </Box>
  );
}

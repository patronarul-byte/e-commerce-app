import { useState } from 'react';
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom';
import {
  Box, Paper, TextField, Button, Typography, Link, Alert,
} from '@mui/material';
import { useLoginMutation } from '../features/auth/authApi';

export default function LoginPage() {
  const [form, setForm] = useState({ email: 'admin@shop.com', password: 'Admin@123' });
  const [login, { isLoading, error }] = useLoginMutation();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form).unwrap();
      navigate(from, { replace: true });
    } catch {
      /* handled via error */
    }
  };

  return (
    <Box sx={{ maxWidth: 420, mx: 'auto', mt: 6 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom>Sign in</Typography>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error?.data?.message || 'Login failed'}
          </Alert>
        )}
        <form onSubmit={onSubmit}>
          <TextField
            fullWidth margin="normal" label="Email" name="email" type="email"
            value={form.email} onChange={onChange} required
          />
          <TextField
            fullWidth margin="normal" label="Password" name="password" type="password"
            value={form.password} onChange={onChange} required
          />
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }} disabled={isLoading}>
            {isLoading ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>
        <Typography sx={{ mt: 2 }} variant="body2">
          No account?{' '}
          <Link component={RouterLink} to="/register">Create one</Link>
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
          Demo: admin@shop.com / Admin@123 · customer@shop.com / Customer@123
        </Typography>
      </Paper>
    </Box>
  );
}

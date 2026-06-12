import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box, Paper, TextField, Button, Typography, Link, Alert,
} from '@mui/material';
import { useRegisterMutation } from '../features/auth/authApi';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [register, { isLoading, error }] = useRegisterMutation();
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form).unwrap();
      navigate('/', { replace: true });
    } catch {
      /* handled via error */
    }
  };

  const fieldErrors = error?.data?.errors || [];

  return (
    <Box sx={{ maxWidth: 420, mx: 'auto', mt: 6 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom>Create account</Typography>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error?.data?.message || 'Registration failed'}
          </Alert>
        )}
        <form onSubmit={onSubmit}>
          <TextField
            fullWidth margin="normal" label="Name" name="name"
            value={form.name} onChange={onChange} required
            helperText={fieldErrors.find((f) => f.field === 'name')?.message}
          />
          <TextField
            fullWidth margin="normal" label="Email" name="email" type="email"
            value={form.email} onChange={onChange} required
            helperText={fieldErrors.find((f) => f.field === 'email')?.message}
          />
          <TextField
            fullWidth margin="normal" label="Password" name="password" type="password"
            value={form.password} onChange={onChange} required
            helperText={
              fieldErrors.find((f) => f.field === 'password')?.message ||
              'At least 8 characters'
            }
          />
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }} disabled={isLoading}>
            {isLoading ? 'Creating…' : 'Create account'}
          </Button>
        </form>
        <Typography sx={{ mt: 2 }} variant="body2">
          Already have an account?{' '}
          <Link component={RouterLink} to="/login">Sign in</Link>
        </Typography>
      </Paper>
    </Box>
  );
}

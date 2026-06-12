import { Alert } from '@mui/material';

// Normalizes RTK Query error shapes into a readable message.
export default function ErrorMessage({ error }) {
  const message =
    error?.data?.message ||
    error?.error ||
    error?.message ||
    'Something went wrong. Please try again.';
  return <Alert severity="error" sx={{ my: 2 }}>{message}</Alert>;
}

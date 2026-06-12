import { Box, Typography, Paper, Avatar, Chip, Stack } from '@mui/material';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../features/auth/authSlice';

export default function ProfilePage() {
  const user = useSelector(selectCurrentUser);

  return (
    <Box sx={{ maxWidth: 480, mx: 'auto' }}>
      <Typography variant="h5" gutterBottom>My Profile</Typography>
      <Paper sx={{ p: 4 }}>
        <Stack direction="row" spacing={3} alignItems="center">
          <Avatar sx={{ width: 72, height: 72, bgcolor: 'primary.main', fontSize: 28 }}>
            {user?.name?.[0]?.toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="h6">{user?.name}</Typography>
            <Typography color="text.secondary">{user?.email}</Typography>
            <Chip
              label={user?.role}
              size="small"
              color={user?.role === 'admin' ? 'secondary' : 'default'}
              sx={{ mt: 1 }}
            />
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
}

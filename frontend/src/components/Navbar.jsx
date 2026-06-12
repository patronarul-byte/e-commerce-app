import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  AppBar, Toolbar, Typography, Button, Box, IconButton, Badge, Menu, MenuItem,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StorefrontIcon from '@mui/icons-material/Storefront';
import { useState } from 'react';
import { selectCurrentUser, selectIsAuthenticated, logout } from '../features/auth/authSlice';
import { useGetCartQuery } from '../features/cart/cartApi';

export default function Navbar() {
  const isAuth = useSelector(selectIsAuthenticated);
  const user = useSelector(selectCurrentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [anchor, setAnchor] = useState(null);

  const { data: cart } = useGetCartQuery(undefined, { skip: !isAuth });
  const cartCount = cart?.data?.itemCount ?? 0;

  const handleLogout = () => {
    dispatch(logout());
    setAnchor(null);
    navigate('/');
  };

  return (
    <AppBar position="sticky" color="primary" elevation={1}>
      <Toolbar>
        <StorefrontIcon sx={{ mr: 1 }} />
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ color: 'inherit', textDecoration: 'none', flexGrow: 1 }}
        >
          ShopHub
        </Typography>

        <Button color="inherit" component={RouterLink} to="/products">
          Products
        </Button>

        {isAuth && (
          <IconButton color="inherit" component={RouterLink} to="/cart" aria-label="cart">
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        )}

        {isAuth ? (
          <>
            <Button color="inherit" onClick={(e) => setAnchor(e.currentTarget)}>
              {user?.name || 'Account'}
            </Button>
            <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
              <MenuItem component={RouterLink} to="/profile" onClick={() => setAnchor(null)}>
                Profile
              </MenuItem>
              <MenuItem component={RouterLink} to="/orders" onClick={() => setAnchor(null)}>
                My Orders
              </MenuItem>
              {user?.role === 'admin' && (
                <MenuItem component={RouterLink} to="/admin" onClick={() => setAnchor(null)}>
                  Admin Dashboard
                </MenuItem>
              )}
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
          </>
        ) : (
          <Box>
            <Button color="inherit" component={RouterLink} to="/login">
              Login
            </Button>
            <Button color="inherit" component={RouterLink} to="/register">
              Register
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}

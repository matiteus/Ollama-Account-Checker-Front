"use client";
import * as React from 'react';
import { useRouter } from 'next/navigation';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import AdbIcon from '@mui/icons-material/Adb';
import { useAuth } from '../AuthContext';

function ResponsiveAppBar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleLogout = () => {
    handleCloseUserMenu();
    logout();
    router.push('/login');
  };

  const handleLogin = () => {
    router.push('/login');
  };

  const handleRegister = () => {
    router.push('/register');
  };

  return (
    <AppBar position="static" id="app-bar">
      <Container maxWidth="xl" id="container">
        <Toolbar disableGutters id="toolbar">
          <AdbIcon id="desktop-logo-icon" sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
          <Typography
            id="desktop-logo-text"
            variant="h6"
            noWrap
            component="a"
            href="/"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'sans-serif',
              fontWeight: 700,
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            Olamma Account Manager
          </Typography>

          <Box id="title-box" sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center' }}>
          </Box>
          
          <Box id="user-menu-box" sx={{ flexGrow: 0 }}>
            {user ? (
              <>
                <Tooltip id="settings-tooltip" title="Open settings">
                  <IconButton id="user-menu-button" onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar id="user-avatar" alt={user.email}>
                      {user.email.charAt(0).toUpperCase()}
                    </Avatar>
                  </IconButton>
                </Tooltip>
                <Menu
                  id="user-menu"
                  sx={{ mt: '45px' }}
                  anchorEl={anchorElUser}
                  anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  <MenuItem id="menu-item-profile" onClick={handleCloseUserMenu}>
                    <Typography id="menu-item-text-profile" sx={{ textAlign: 'center' }}>Profile</Typography>
                  </MenuItem>
                  <MenuItem id="menu-item-logout" onClick={handleLogout}>
                    <Typography id="menu-item-text-logout" sx={{ textAlign: 'center' }}>Logout</Typography>
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button color="inherit" onClick={handleLogin}>
                  Login
                </Button>
                <Button color="inherit" variant="outlined" onClick={handleRegister}>
                  Sign Up
                </Button>
              </Box>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default ResponsiveAppBar;

import { Box, Toolbar, useMediaQuery, useTheme } from '@mui/material'
import { Outlet } from 'react-router-dom'
import { useState } from 'react';
import AppSidebar from '../components/layout/AppSidebar';


const drawerWidth = 260;

const Layout = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };


  return (
    <Box sx={{ display: 'flex' }}>
      {/* AppBar y Drawer encapsulados en un componente */}
      <AppSidebar 
        drawerWidth={drawerWidth}
        isMobile={isMobile}
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
      />

      {/* Contenido principal */}
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          p: 3, 
          backgroundColor: 'var(--color-bg)', 
          minHeight: '100vh', 
          width: { md: `calc(100% - ${drawerWidth}px)` } 
        }}
      >
        <Toolbar /> {/* Espaciador del AppBar */}
        <Outlet />
      </Box>
    </Box>
  );
}

export default Layout
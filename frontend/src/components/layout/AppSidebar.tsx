import { 
  Box, 
  Drawer, 
  AppBar, 
  Toolbar, 
  Typography, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  IconButton 
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ParkIcon from '@mui/icons-material/Park';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate, useLocation } from 'react-router-dom';

interface AppSidebarProps {
  drawerWidth: number;
  isMobile: boolean;
  mobileOpen: boolean;
  handleDrawerToggle: () => void;
}

const AppSidebar = ({ 
  drawerWidth, 
  isMobile, 
  mobileOpen, 
  handleDrawerToggle 
}: AppSidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Parques', icon: <ParkIcon />, path: '/parques' },
    { text: 'Guardaparques', icon: <SupervisorAccountIcon />, path: '/guardaparques' },
  ];

  const drawerContent = (
    <Box sx={{ backgroundColor: 'var(--color-surface)', height: '100%' }}>
      <Toolbar /> {/* Espaciador para alinear con el AppBar */}
      <Box sx={{ overflow: 'auto', mt: 2, px: 1.5 }}>
        <List>
          {menuItems.map((item) => {
            const isSelected = location.pathname === item.path;
            return (
              <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
                <ListItemButton 
                  selected={isSelected}
                  onClick={() => {
                    navigate(item.path);
                    if (isMobile) handleDrawerToggle();
                  }}
                  sx={{
                    borderRadius: '8px',
                    '&.Mui-selected': {
                      backgroundColor: 'var(--color-primary-dark)', // Fondo sutil usando color primario
                      '&:hover': { backgroundColor: 'var(--color-primary)' },
                      '& .MuiListItemIcon-root': { color: 'var(--color-surface)' },
                      '& .MuiListItemText-primary': { color: 'var(--color-surface)' },
                    },
                    '&:hover': {
                      backgroundColor: 'var(--color-border)',
                    }
                  }}
                >
                  <ListItemIcon sx={{ color: isSelected ? 'var(--color-surface)' : 'var(--color-text-main)' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                    slotProps={{
                      primary: {
                        sx: {
                          fontWeight: "bold",
                          color: isSelected ? 'var(--color-surface)' : 'var(--color-text-main)',
                        },
                      },
                    }} 
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Barra superior institucional usando el color primario global */}
      <AppBar 
        position="fixed" 
        sx={{ 
          zIndex: (theme) => theme.zIndex.drawer + 1, 
          backgroundColor: 'var(--color-primary)',
          boxShadow: 'none',
          borderBottom: '1px solid var(--color-border)'
        }}
      >
        <Toolbar>
          {/* Botón Hamburguesa visible solo en celulares/tablets */}
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="abrir menu"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}

          <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 'bold', color: 'var(--color-surface)' }}>
            Gestión de Guardaparques
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Menú Lateral Adaptativo */}
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        {/* Drawer para Celulares */}
        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true,
            }}
            sx={{
              display: { xs: 'block', md: 'none' },
              [`& .MuiDrawer-paper`]: { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid var(--color-border)' },
            }}
          >
            {drawerContent}
          </Drawer>
        ) : (
          /* Drawer para Escritorio */
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: 'none', md: 'block' },
              [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box', borderRight: '1px solid var(--color-border)' },
            }}
            open
          >
            {drawerContent}
          </Drawer>
        )}
      </Box>
    </>
  );
}

export default AppSidebar;
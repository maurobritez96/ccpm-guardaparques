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
  const location = useLocation(); // Útil si quieres marcar cuál pestaña está activa

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Parques', icon: <ParkIcon />, path: '/parques' },
    { text: 'Guardaparques', icon: <SupervisorAccountIcon />, path: '/guardaparques' },
  ];

  const drawerContent = (
    <Box>
      <Toolbar /> {/* Espaciador para alinear con el AppBar */}
      <Box sx={{ overflow: 'auto', mt: 2 }}>
        <List>
          {menuItems.map((item) => {
            const isSelected = location.pathname === item.path;
            return (
              <ListItem key={item.text} disablePadding>
                <ListItemButton 
                  selected={isSelected}
                  onClick={() => {
                    navigate(item.path);
                    if (isMobile) handleDrawerToggle(); // Cierra el menú en celular al hacer click
                  }}
                  sx={{
                    '&.Mui-selected': {
                      backgroundColor: '#e8f5e9',
                      '&:hover': { backgroundColor: '#c8e6c9' },
                      '& .MuiListItemIcon-root': { color: '#2e7d32' },
                    }
                  }}
                >
                  <ListItemIcon sx={{ color: isSelected ? '#2e7d32' : 'inherit' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                    slotProps={{
                      primary: {
                        sx: {
                          fontWeight: "bold",
                          color: "text.primary",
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
      {/* Barra superior institucional */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, backgroundColor: '#2e7d32' }}>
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

          <Typography variant="h6" noWrap component="div">
            Gestión de Guardaparques
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Menú Lateral Adaptativo */}
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        {/* Drawer para Celulares (Temporal / Desplegable) */}
        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true, // Mejora el rendimiento en dispositivos móviles
            }}
            sx={{
              display: { xs: 'block', md: 'none' },
              [`& .MuiDrawer-paper`]: { boxSizing: 'border-box', width: drawerWidth },
            }}
          >
            {drawerContent}
          </Drawer>
        ) : (
          /* Drawer para Escritorio (Permanente / Fijo) */
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: 'none', md: 'block' },
              [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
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
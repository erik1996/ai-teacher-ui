import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from '@mui/material';
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { TokenManager } from '../utils/tokenManager';
import TeacherSidebar from './TeacherSidebar';

const drawerWidth = 240;

interface TeacherLayoutProps {
  children: React.ReactNode;
}

const TeacherLayout: React.FC<TeacherLayoutProps> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    {
      text: 'Dashboard',
      icon: '📊',
      path: ROUTES.TEACHER.DASHBOARD,
    },
    {
      text: 'Classes & Groups',
      icon: '🏫',
      path: ROUTES.TEACHER.CLASSES,
    },
    {
      text: 'Assignments',
      icon: '📝',
      path: ROUTES.TEACHER.ASSIGNMENTS,
    },
    {
      text: 'Students',
      icon: '👥',
      path: ROUTES.TEACHER.STUDENTS,
    },
  ];

  const handleLogout = () => {
    TokenManager.clearTokens();
    navigate(ROUTES.LOGIN);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const drawer = (
    <Box>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              onClick={() => handleNavigation(item.path)}
              selected={isActive(item.path)}
              sx={{
                mx: 1,
                borderRadius: 2,
                '&.Mui-selected': {
                  backgroundColor: 'rgba(79, 156, 255, 0.1)',
                  '&:hover': {
                    backgroundColor: 'rgba(79, 156, 255, 0.15)',
                  },
                },
                '&:hover': {
                  backgroundColor: 'rgba(79, 156, 255, 0.05)',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: isActive(item.path)
                    ? 'primary.main'
                    : 'text.secondary',
                  minWidth: 40,
                  fontSize: '1.2rem',
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                sx={{
                  '& .MuiListItemText-primary': {
                    color: isActive(item.path)
                      ? 'primary.main'
                      : 'text.primary',
                    fontWeight: isActive(item.path) ? 500 : 400,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ mt: 'auto', p: 2 }}>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2,
            '&:hover': {
              backgroundColor: 'rgba(248, 113, 113, 0.1)',
            },
          }}
        >
          <ListItemIcon sx={{ color: 'error.main', minWidth: 40 }}>
            🚪
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            sx={{
              '& .MuiListItemText-primary': {
                color: 'error.main',
                fontWeight: 500,
              },
            }}
          />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        {/* Mobile drawer */}
        <TeacherSidebar open={mobileOpen} onClose={handleDrawerToggle} />
        {/* Desktop drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              backgroundColor: '#111827',
              borderRight: '1px solid #1E293B',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

export default TeacherLayout;

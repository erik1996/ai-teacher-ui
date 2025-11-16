import {
  Assignment,
  Dashboard,
  Group,
  Logout,
  School,
} from '@mui/icons-material';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { TokenManager } from '../utils/tokenManager';

const drawerWidth = 240;

interface TeacherSidebarProps {
  open: boolean;
  onClose: () => void;
}

const TeacherSidebar: React.FC<TeacherSidebarProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      text: 'Dashboard',
      icon: <Dashboard />,
      path: ROUTES.TEACHER.DASHBOARD,
    },
    {
      text: 'Classes & Groups',
      icon: <School />,
      path: ROUTES.TEACHER.CLASSES,
    },
    {
      text: 'Assignments',
      icon: <Assignment />,
      path: ROUTES.TEACHER.ASSIGNMENTS,
    },
    {
      text: 'Students',
      icon: <Group />,
      path: ROUTES.TEACHER.STUDENTS,
    },
  ];

  const handleLogout = () => {
    TokenManager.clearTokens();
    navigate(ROUTES.LOGIN);
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose(); // Close sidebar on mobile after navigation
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <Drawer
      variant="temporary"
      open={open}
      onClose={onClose}
      ModalProps={{
        keepMounted: true, // Better open performance on mobile
      }}
      sx={{
        display: { xs: 'block', md: 'none' },
        '& .MuiDrawer-paper': {
          boxSizing: 'border-box',
          width: drawerWidth,
          backgroundColor: '#111827',
          borderRight: '1px solid #1E293B',
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" color="text.primary" sx={{ fontWeight: 600 }}>
          Teacher Portal
        </Typography>
      </Box>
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
            <Logout />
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
    </Drawer>
  );
};

export default TeacherSidebar;

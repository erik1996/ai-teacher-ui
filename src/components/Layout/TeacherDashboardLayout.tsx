import {
  Bookmark,
  Close,
  ExitToApp,
  Feedback,
  Help,
  History,
  Menu as MenuIcon,
  NotificationsActive,
  Psychology,
  Settings,
  Star,
  TrendingUp,
} from '@mui/icons-material';
import {
  Avatar,
  Badge,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const drawerWidth = 300;

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const TeacherDashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
}) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSignOut = () => {
    navigate('/');
  };

  const menuItems = [
    {
      text: 'AI Assistant',
      path: '/dashboard/ai-assistant',
      icon: <Psychology />,
      badge: 'Active',
      description: 'Chat with Owl to create content',
    },
  ];

  const statsItems = [
    { label: 'Conversations', value: '12', icon: <History /> },
    { label: 'Content Created', value: '8', icon: <Star /> },
    { label: 'This Week', value: '+3', icon: <TrendingUp /> },
  ];

  const quickActions = [
    { label: 'Recent Chats', icon: <History />, count: 5 },
    { label: 'Saved Content', icon: <Bookmark />, count: 3 },
    { label: 'Help Center', icon: <Help />, count: null },
  ];

  const isActive = (path: string) => {
    return (
      location.pathname === path || location.pathname.startsWith(path + '/')
    );
  };

  const drawer = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        borderRight: '1px solid',
        borderColor: 'divider',
      }}
    >
      {/* Logo/Brand Section */}
      <Box
        sx={{
          p: 3,
          borderBottom: '1px solid',
          borderColor: 'divider',
          textAlign: 'center',
        }}
      >
        <Badge
          overlap="circular"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          badgeContent={
            <Box
              sx={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                bgcolor: '#4caf50',
                border: '2px solid',
                borderColor: 'background.paper',
              }}
            />
          }
        >
          <Avatar
            sx={{
              bgcolor: 'primary.main',
              width: 60,
              height: 60,
              fontSize: '2rem',
              mx: 'auto',
              mb: 2,
              animation: 'owl-breathe 4s ease-in-out infinite',
            }}
          >
            🦉
          </Avatar>
        </Badge>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
          Owl Assistant
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ fontSize: '0.85rem' }}
        >
          AI-powered teaching companion
        </Typography>
      </Box>

      {/* User Stats */}
      <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Typography
          variant="subtitle2"
          color="text.secondary"
          sx={{ mb: 1.5, fontWeight: 600 }}
        >
          Your Activity
        </Typography>
        <Stack spacing={1}>
          {statsItems.map((stat, index) => (
            <Box
              key={index}
              sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}
            >
              <Box sx={{ color: 'primary.main', fontSize: 18 }}>
                {stat.icon}
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: '0.8rem' }}
                >
                  {stat.label}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ fontSize: '1rem', fontWeight: 600 }}
                >
                  {stat.value}
                </Typography>
              </Box>
            </Box>
          ))}
        </Stack>
      </Box>

      {/* Navigation */}
      <Box sx={{ flex: 1, py: 1 }}>
        <List sx={{ px: 1 }}>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => {
                  navigate(item.path);
                  if (isMobile) setMobileOpen(false);
                }}
                selected={isActive(item.path)}
                sx={{
                  borderRadius: 2,
                  py: 1.5,
                  px: 2,
                  '&.Mui-selected': {
                    backgroundColor: 'primary.main',
                    color: 'primary.contrastText',
                    '& .MuiListItemIcon-root': {
                      color: 'primary.contrastText',
                    },
                    '&:hover': {
                      backgroundColor: 'primary.dark',
                    },
                  },
                  '&:hover': {
                    backgroundColor: 'action.hover',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {item.text}
                    </Typography>
                    {item.badge && (
                      <Badge
                        badgeContent={item.badge}
                        color="secondary"
                        sx={{
                          '& .MuiBadge-badge': {
                            fontSize: '0.7rem',
                            minWidth: 16,
                            height: 16,
                          },
                        }}
                      />
                    )}
                  </Box>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontSize: '0.75rem' }}
                  >
                    {item.description}
                  </Typography>
                </Box>
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ mx: 2, my: 2 }} />

        {/* Quick Actions */}
        <Box sx={{ px: 2, mb: 2 }}>
          <Typography
            variant="subtitle2"
            color="text.secondary"
            sx={{ mb: 1.5, fontWeight: 600 }}
          >
            Quick Actions
          </Typography>
          <Stack spacing={1}>
            {quickActions.map((action, index) => (
              <ListItemButton
                key={index}
                sx={{
                  borderRadius: 1.5,
                  py: 1,
                  px: 1.5,
                  minHeight: 40,
                }}
              >
                <ListItemIcon sx={{ minWidth: 32 }}>
                  <Box sx={{ color: 'text.secondary', fontSize: 18 }}>
                    {action.icon}
                  </Box>
                </ListItemIcon>
                <ListItemText
                  primary={action.label}
                  primaryTypographyProps={{
                    fontSize: '0.85rem',
                    fontWeight: 500,
                  }}
                />
                {action.count && (
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ fontSize: '0.75rem' }}
                  >
                    {action.count}
                  </Typography>
                )}
              </ListItemButton>
            ))}
          </Stack>
        </Box>
      </Box>

      {/* Bottom Section */}
      <Box sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
        {/* Notifications */}
        <Box sx={{ p: 2 }}>
          <ListItemButton
            sx={{
              borderRadius: 1.5,
              py: 1.5,
              px: 2,
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <Badge badgeContent={3} color="error">
                <NotificationsActive sx={{ color: 'text.secondary' }} />
              </Badge>
            </ListItemIcon>
            <ListItemText
              primary="Notifications"
              primaryTypographyProps={{
                fontSize: '0.9rem',
                fontWeight: 500,
              }}
            />
          </ListItemButton>
        </Box>

        <Divider />

        {/* User Profile & Settings */}
        <Box sx={{ p: 2 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              p: 1.5,
              borderRadius: 2,
              bgcolor: 'action.hover',
              mb: 1,
            }}
          >
            <Avatar
              sx={{
                bgcolor: 'secondary.main',
                width: 40,
                height: 40,
                fontSize: '1rem',
                fontWeight: 'bold',
              }}
            >
              👤
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                Teacher
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Premium Account
              </Typography>
            </Box>
          </Box>

          <Stack spacing={0.5}>
            <ListItemButton sx={{ borderRadius: 1.5, py: 1, px: 1.5 }}>
              <ListItemIcon sx={{ minWidth: 32 }}>
                <Settings sx={{ fontSize: 18, color: 'text.secondary' }} />
              </ListItemIcon>
              <ListItemText
                primary="Settings"
                primaryTypographyProps={{ fontSize: '0.85rem' }}
              />
            </ListItemButton>

            <ListItemButton sx={{ borderRadius: 1.5, py: 1, px: 1.5 }}>
              <ListItemIcon sx={{ minWidth: 32 }}>
                <Feedback sx={{ fontSize: 18, color: 'text.secondary' }} />
              </ListItemIcon>
              <ListItemText
                primary="Feedback"
                primaryTypographyProps={{ fontSize: '0.85rem' }}
              />
            </ListItemButton>

            <ListItemButton
              onClick={handleSignOut}
              sx={{
                borderRadius: 1.5,
                py: 1,
                px: 1.5,
                color: 'error.main',
                '&:hover': {
                  bgcolor: 'error.main',
                  color: 'error.contrastText',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 32 }}>
                <ExitToApp sx={{ fontSize: 18, color: 'inherit' }} />
              </ListItemIcon>
              <ListItemText
                primary="Sign Out"
                primaryTypographyProps={{ fontSize: '0.85rem' }}
              />
            </ListItemButton>
          </Stack>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* Mobile Menu Button */}
      {isMobile && (
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{
            position: 'fixed',
            top: 16,
            left: 16,
            zIndex: 1300,
            bgcolor: 'background.paper',
            color: 'text.primary',
            boxShadow: 2,
            '&:hover': { bgcolor: 'action.hover' },
          }}
        >
          {mobileOpen ? <Close /> : <MenuIcon />}
        </IconButton>
      )}

      {/* Sidebar */}
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        {/* Mobile drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              bgcolor: 'background.paper',
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* Desktop drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              bgcolor: 'background.paper',
              borderRight: '1px solid',
              borderColor: 'divider',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          bgcolor: 'background.default',
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

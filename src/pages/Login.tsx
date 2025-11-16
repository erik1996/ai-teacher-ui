import {
  ArrowBack,
  Google as GoogleIcon,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  Container,
  Divider,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/api';
import { ROUTES, getDashboardRoute } from '../constants/routes';
import { TokenManager } from '../utils/tokenManager';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleInputChange =
    (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
      setError('');
    };

  const handleSignIn = async () => {
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await api.auth.login(formData);

      // Store tokens in TokenManager
      TokenManager.setTokens(
        response.data.accessToken,
        response.data.refreshToken
      );

      // Get user role from token to determine dashboard route
      const userRole = TokenManager.getUserRole();
      const dashboardRoute = getDashboardRoute(userRole);

      // Navigate to appropriate dashboard based on user role
      navigate(dashboardRoute);
    } catch (error: any) {
      console.error('Login error:', error);

      // Handle different error types
      if (error.response?.status === 401) {
        setError('Invalid email or password. Please try again.');
      } else if (error.response?.status === 422) {
        setError('Please check your email and password format.');
      } else if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError('Login failed. Please check your credentials and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError('');

    // Simulate Google OAuth
    setTimeout(() => {
      // In a real app, this would handle Google OAuth
      console.log('Google Sign In initiated');
      navigate('/dashboard');
    }, 1500);
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleSignIn();
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: { xs: 1, sm: 2 },
      }}
    >
      <Container maxWidth="sm">
        {/* Back Button */}
        <Box sx={{ mb: { xs: 2, sm: 4 } }}>
          <IconButton onClick={() => navigate(ROUTES.HOME)}>
            <ArrowBack />
          </IconButton>
        </Box>

        {/* Sign In Form */}
        <Paper
          sx={{
            p: { xs: 3, sm: 4, md: 6 },
            maxWidth: { xs: '100%', sm: '600px' },
            mx: 'auto',
            width: '100%',
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: { xs: 3, sm: 4 } }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: { xs: 1.5, sm: 2 },
                mb: { xs: 2, sm: 3 },
                flexDirection: { xs: 'column', sm: 'row' },
              }}
            >
              <Box
                sx={{
                  width: { xs: 40, sm: 48 },
                  height: { xs: 40, sm: 48 },
                  backgroundColor: 'primary.main',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Typography sx={{ fontSize: { xs: '20px', sm: '24px' } }}>
                  🦉
                </Typography>
              </Box>
              <Typography variant="h4" color="primary">
                Owl
              </Typography>
            </Box>
            <Typography variant="h5" sx={{ mb: 1 }}>
              Welcome back
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sign in to your account
            </Typography>
          </Box>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* Google Sign In */}
          <Button
            fullWidth
            variant="outlined"
            size="large"
            startIcon={<GoogleIcon />}
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
            sx={{ mb: 3 }}
          >
            {googleLoading ? 'Connecting...' : 'Continue with Google'}
          </Button>

          {/* Divider */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              mb: 3,
              gap: { xs: 1, sm: 2 },
            }}
          >
            <Divider sx={{ flex: 1 }} />
            <Typography variant="caption" sx={{ px: { xs: 1, sm: 2 } }}>
              or
            </Typography>
            <Divider sx={{ flex: 1 }} />
          </Box>

          {/* Email Field */}
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={formData.email}
            onChange={handleInputChange('email')}
            onKeyPress={handleKeyPress}
            sx={{ mb: 3 }}
          />

          {/* Password Field */}
          <TextField
            fullWidth
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={handleInputChange('password')}
            onKeyPress={handleKeyPress}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3 }}
          />

          {/* Forgot Password */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              mb: { xs: 3, sm: 4 },
            }}
          >
            <Typography
              component={Link}
              to={ROUTES.FORGOT_PASSWORD}
              variant="body2"
              color="primary"
            >
              Forgot password?
            </Typography>
          </Box>

          {/* Sign In Button */}
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSignIn}
            disabled={loading}
            sx={{ mb: { xs: 3, sm: 4 } }}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </Button>

          {/* Sign Up Link */}
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Don't have an account?{' '}
              <Typography component={Link} to={ROUTES.REGISTER} color="primary">
                Sign up
              </Typography>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

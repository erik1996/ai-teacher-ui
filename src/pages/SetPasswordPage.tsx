import {
  ArrowBack,
  Cancel,
  CheckCircle,
  Email,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  Container,
  IconButton,
  InputAdornment,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../api/api';
import { ROUTES } from '../constants/routes';

interface PasswordRequirement {
  label: string;
  test: (password: string) => boolean;
}

export const SetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get email, token, and user data from navigation state or URL params
  const email =
    location.state?.email ||
    new URLSearchParams(location.search).get('email') ||
    '';
  const token =
    location.state?.token ||
    new URLSearchParams(location.search).get('token') ||
    '';
  const userData = location.state?.userData || {};

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Password requirements
  const requirements: PasswordRequirement[] = [
    { label: 'At least 8 characters', test: (pwd) => pwd.length >= 8 },
    { label: 'Contains uppercase letter', test: (pwd) => /[A-Z]/.test(pwd) },
    { label: 'Contains lowercase letter', test: (pwd) => /[a-z]/.test(pwd) },
    { label: 'Contains number', test: (pwd) => /\d/.test(pwd) },
    {
      label: 'Contains special character',
      test: (pwd) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
    },
  ];

  // Calculate password strength
  const getPasswordStrength = (password: string) => {
    const metRequirements = requirements.filter((req) =>
      req.test(password)
    ).length;
    return (metRequirements / requirements.length) * 100;
  };

  const getPasswordStrengthColor = (strength: number) => {
    if (strength < 40) return 'error';
    if (strength < 70) return 'warning';
    return 'success';
  };

  const getPasswordStrengthText = (strength: number) => {
    if (strength < 40) return 'Weak';
    if (strength < 70) return 'Medium';
    return 'Strong';
  };

  // Redirect if no email or token provided
  useEffect(() => {
    if (!email || !token) {
      navigate(ROUTES.REGISTER);
    }
  }, [email, token, navigate]);

  const handleInputChange =
    (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
      setError('');
    };

  const validatePasswords = () => {
    if (!formData.password) {
      setError('Password is required');
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    const strength = getPasswordStrength(formData.password);
    if (strength < 70) {
      setError(
        'Password must meet at least 4 requirements for medium strength'
      );
      return false;
    }

    return true;
  };

  const handleSetPassword = async () => {
    if (!validatePasswords()) return;

    setLoading(true);
    setError('');

    try {
      // Call the set password API
      await api.auth.setPassword({
        email: email,
        token: token,
        newPassword: formData.password,
      });

      // Navigate to login page with success message
      navigate(ROUTES.LOGIN, {
        state: {
          message:
            'Password set successfully! Please sign in with your new password.',
        },
      });
    } catch (error: any) {
      console.error('Set password error:', error);

      // Handle different error types
      if (error.response?.status === 400) {
        setError(
          'Invalid or expired token. Please request a new password reset link.'
        );
      } else if (error.response?.status === 422) {
        setError('Please check your information and try again.');
      } else if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError('Failed to set password. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleSetPassword();
    }
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthColor = getPasswordStrengthColor(passwordStrength);
  const strengthText = getPasswordStrengthText(passwordStrength);

  if (!email || !token) {
    return null; // Will redirect in useEffect
  }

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
          <IconButton onClick={() => navigate(ROUTES.REGISTER)}>
            <ArrowBack />
          </IconButton>
        </Box>

        {/* Set Password Form */}
        <Paper
          sx={{
            p: { xs: 3, sm: 4, md: 6 },
            maxWidth: { xs: '100%', sm: '500px' },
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
              Set your password
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Create a secure password for {email}
            </Typography>
          </Box>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* Email Field */}
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            value={email}
            disabled
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email color="action" />
                </InputAdornment>
              ),
            }}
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
            sx={{ mb: 2 }}
          />

          {/* Password Strength Indicator */}
          {formData.password && (
            <Box sx={{ mb: 3 }}>
              <Box
                sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}
              >
                <Typography variant="body2" color="text.secondary">
                  Password strength
                </Typography>
                <Typography
                  variant="body2"
                  color={
                    strengthColor === 'error'
                      ? 'error.main'
                      : strengthColor === 'warning'
                      ? 'warning.main'
                      : 'success.main'
                  }
                  sx={{ fontWeight: 600 }}
                >
                  {strengthText}
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={passwordStrength}
                color={strengthColor}
                sx={{ mb: 2 }}
              />

              {/* Password Requirements */}
              <List dense sx={{ py: 0 }}>
                {requirements.map((requirement, index) => {
                  const isMet = requirement.test(formData.password);
                  return (
                    <ListItem key={index} sx={{ py: 0.5, px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        {isMet ? (
                          <CheckCircle
                            sx={{ fontSize: 16, color: 'success.main' }}
                          />
                        ) : (
                          <Cancel
                            sx={{ fontSize: 16, color: 'text.disabled' }}
                          />
                        )}
                      </ListItemIcon>
                      <ListItemText
                        primary={requirement.label}
                        primaryTypographyProps={{
                          variant: 'body2',
                          color: isMet ? 'text.primary' : 'text.disabled',
                        }}
                      />
                    </ListItem>
                  );
                })}
              </List>
            </Box>
          )}

          {/* Confirm Password Field */}
          <TextField
            fullWidth
            label="Confirm Password"
            type={showConfirmPassword ? 'text' : 'password'}
            value={formData.confirmPassword}
            onChange={handleInputChange('confirmPassword')}
            onKeyPress={handleKeyPress}
            error={
              !!(
                formData.confirmPassword &&
                formData.password !== formData.confirmPassword
              )
            }
            helperText={
              formData.confirmPassword &&
              formData.password !== formData.confirmPassword
                ? 'Passwords do not match'
                : ''
            }
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ mb: { xs: 3, sm: 4 } }}
          />

          {/* Set Password Button */}
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSetPassword}
            disabled={loading || passwordStrength < 70}
            sx={{ mb: { xs: 3, sm: 4 } }}
          >
            {loading ? 'Setting password...' : 'Complete setup'}
          </Button>

          {/* Back to Sign In Link */}
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Typography component={Link} to={ROUTES.LOGIN} color="primary">
                Sign in
              </Typography>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

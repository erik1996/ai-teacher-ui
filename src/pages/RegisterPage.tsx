import { ArrowBack, Google as GoogleIcon } from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Container,
  Divider,
  FormControlLabel,
  IconButton,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/api';
import { ROUTES } from '../constants/routes';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    termsAndConditions: false,
    emailNotifications: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{
    [key: string]: string;
  }>({});

  const handleInputChange =
    (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.value });
      setError('');
      if (validationErrors[field]) {
        setValidationErrors({ ...validationErrors, [field]: '' });
      }
    };

  const handleCheckboxChange =
    (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [field]: event.target.checked });
      setError('');
    };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};

    if (!formData.firstName.trim()) errors.firstName = 'First name is required';
    if (!formData.lastName.trim()) errors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }
    if (!formData.termsAndConditions) {
      errors.termsAndConditions = 'You must accept the terms and conditions';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSignUp = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setError('');

    try {
      const response = await api.auth.register(formData);

      // Show success message and navigate to login
      console.log('Registration successful:', response.data);

      // Navigate to login page with success message
      navigate(ROUTES.LOGIN, {
        state: {
          message:
            'Registration successful! Please sign in with your credentials.',
        },
      });
    } catch (error: any) {
      console.error('Registration error:', error);

      // Handle different error types
      if (error.response?.status === 400) {
        setError('Invalid registration data. Please check your information.');
      } else if (error.response?.status === 409) {
        setError('An account with this email already exists.');
      } else if (error.response?.status === 422) {
        setError('Please check your email format and required fields.');
      } else if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError('Registration failed. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setGoogleLoading(true);
    setError('');

    // Simulate Google OAuth
    setTimeout(() => {
      // In a real app, this would handle Google OAuth
      console.log('Google Sign Up initiated');
      navigate('/dashboard');
    }, 1500);
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleSignUp();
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

        {/* Sign Up Form */}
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
              Create account
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Join thousands of educators
            </Typography>
          </Box>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* Google Sign Up */}
          <Button
            fullWidth
            variant="outlined"
            size="large"
            startIcon={<GoogleIcon />}
            onClick={handleGoogleSignUp}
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

          {/* Name Fields */}
          <Box
            sx={{
              display: 'flex',
              gap: { xs: 1, sm: 2 },
              mb: 3,
              flexDirection: { xs: 'column', sm: 'row' },
            }}
          >
            <TextField
              fullWidth
              label="First Name"
              value={formData.firstName}
              onChange={handleInputChange('firstName')}
              onKeyPress={handleKeyPress}
              error={!!validationErrors.firstName}
              helperText={validationErrors.firstName}
            />
            <TextField
              fullWidth
              label="Last Name"
              value={formData.lastName}
              onChange={handleInputChange('lastName')}
              onKeyPress={handleKeyPress}
              error={!!validationErrors.lastName}
              helperText={validationErrors.lastName}
            />
          </Box>

          {/* Email Field */}
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={formData.email}
            onChange={handleInputChange('email')}
            onKeyPress={handleKeyPress}
            error={!!validationErrors.email}
            helperText={validationErrors.email}
            sx={{ mb: 3 }}
          />

          {/* Phone Number Field */}
          <TextField
            fullWidth
            label="Phone Number (Optional)"
            type="tel"
            value={formData.phoneNumber}
            onChange={handleInputChange('phoneNumber')}
            onKeyPress={handleKeyPress}
            sx={{ mb: 3 }}
          />

          {/* Terms and Conditions */}
          <FormControlLabel
            control={
              <Checkbox
                checked={formData.termsAndConditions}
                onChange={handleCheckboxChange('termsAndConditions')}
                color="primary"
              />
            }
            label={
              <Typography variant="body2">
                I agree to the{' '}
                <Typography
                  component="span"
                  color="primary"
                  sx={{ textDecoration: 'underline', cursor: 'pointer' }}
                >
                  Terms and Conditions
                </Typography>
              </Typography>
            }
            sx={{ mb: 2 }}
          />
          {validationErrors.termsAndConditions && (
            <Typography
              variant="caption"
              color="error"
              sx={{ mb: 2, display: 'block' }}
            >
              {validationErrors.termsAndConditions}
            </Typography>
          )}

          {/* Email Notifications */}
          <FormControlLabel
            control={
              <Checkbox
                checked={formData.emailNotifications}
                onChange={handleCheckboxChange('emailNotifications')}
                color="primary"
              />
            }
            label="I want to receive email notifications about updates and new features"
            sx={{ mb: 3 }}
          />

          {/* Sign Up Button */}
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSignUp}
            disabled={loading}
            sx={{ mb: { xs: 3, sm: 4 } }}
          >
            {loading ? 'Creating account...' : 'Create account'}
          </Button>

          {/* Sign In Link */}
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

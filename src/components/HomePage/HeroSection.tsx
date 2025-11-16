import {
  ArrowForward,
  AutoAwesome,
  Bolt,
  CheckCircle,
  GpsFixed,
  People,
  PlayArrow,
} from '@mui/icons-material';
import { Box, Button, Chip, Container, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  return (
    <Box
      component="section"
      sx={{
        pt: 12,
        pb: 10,
        px: 2,
        background: (theme) =>
          `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${theme.palette.background.default} 50%, rgba(45, 39, 35, 0.3) 100%)`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10 }}>
        <Box
          sx={{
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          {/* Badge */}
          <Box
            sx={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(50px)',
              transition: 'all 0.6s ease',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Chip
              icon={<AutoAwesome />}
              label="AI-Powered Education"
              color="primary"
              sx={{
                animation: 'owl-float 8s ease-in-out infinite',
                px: 2,
                py: 1,
              }}
            />
          </Box>

          {/* Main Headline */}
          <Box
            sx={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(50px)',
              transition: 'all 0.6s ease 0.1s',
            }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '3rem', md: '5rem', lg: '6rem' },
                lineHeight: 1.1,
                mb: 3,
              }}
            >
              Your AI Student Assistant for{' '}
              <Box
                component="span"
                sx={{
                  background: (theme) =>
                    `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    right: '-2px',
                    bottom: 0,
                    width: '2px',
                    height: '100%',
                    backgroundColor: 'primary.main',
                    animation: 'blink-caret 0.75s step-end infinite',
                  },
                }}
              >
                Class
              </Box>
              <Box
                component="span"
                sx={{
                  ml: 2,
                  fontSize: '0.8em',
                  animation: 'owl-float 8s ease-in-out infinite',
                }}
              >
                🦉
              </Box>
            </Typography>
            <Typography
              variant="h5"
              color="text.secondary"
              sx={{
                maxWidth: '900px',
                mx: 'auto',
                lineHeight: 1.6,
                fontSize: { xs: '1.25rem', md: '1.5rem' },
                mb: 2,
              }}
            >
              Create assignments, quizzes & homework with AI. Students get
              instant explanations, teachers get powerful analytics to identify
              gaps and generate targeted content.
            </Typography>
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 2,
                mb: 2,
              }}
            >
              {[
                '🎯 Smart Content Generation',
                '📊 Real-time Analytics',
                '🤖 Instant AI Explanations',
                '📈 Adaptive Learning Paths',
              ].map((feature, index) => (
                <Chip key={index} label={feature} color="secondary" />
              ))}
            </Box>
          </Box>

          {/* CTA Buttons */}
          <Box
            sx={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(50px)',
              transition: 'all 0.6s ease 0.2s',
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 2,
              justifyContent: 'center',
            }}
          >
            <Button
              variant="contained"
              endIcon={<ArrowForward />}
              onClick={() => navigate(ROUTES.REGISTER)}
              size="large"
              sx={{
                px: 4,
                py: 2,
                fontSize: '1.125rem',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 0,
                  height: 0,
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.2)',
                  transition: 'width 0.6s, height 0.6s',
                  transform: 'translate(-50%, -50%)',
                },
                '&:hover::before': {
                  width: '300px',
                  height: '300px',
                },
              }}
            >
              Get Started Free
            </Button>
            <Button
              variant="outlined"
              startIcon={<PlayArrow />}
              size="large"
              sx={{
                px: 4,
                py: 2,
                fontSize: '1.125rem',
                borderWidth: '2px',
                '&:hover': {
                  backgroundColor: 'secondary.main',
                  color: 'secondary.contrastText',
                  borderColor: 'secondary.main',
                },
              }}
            >
              Watch Demo
            </Button>
          </Box>

          {/* Trust Indicators */}
          <Box
            sx={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(50px)',
              transition: 'all 0.6s ease 0.4s',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 4,
              mt: 2,
            }}
          >
            {[
              'Trusted by 2K+ teachers worldwide',
              'AI generates content in seconds',
              'Students get 95% better understanding',
              'Teachers save 8+ hours weekly',
            ].map((text, index) => (
              <Box
                key={index}
                sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
              >
                <CheckCircle sx={{ fontSize: 16, color: 'primary.main' }} />
                <Typography variant="body2" color="text.secondary">
                  {text}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Floating Achievement Badges */}
          <Box sx={{ position: 'relative', mt: 8 }}>
            <Box
              sx={{
                position: 'absolute',
                top: '-32px',
                left: '25%',
                backgroundColor: 'primary.main',
                color: 'primary.contrastText',
                px: 2,
                py: 1.5,
                borderRadius: '12px',
                fontSize: '0.875rem',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                boxShadow: (theme) =>
                  `0 8px 24px ${theme.palette.primary.main}4D`,
                animation: 'owl-float 8s ease-in-out infinite',
                '&::after': {
                  content: '"✨"',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  animation: 'golden-sparkle 2s ease-in-out infinite',
                  pointerEvents: 'none',
                },
              }}
            >
              <Bolt sx={{ fontSize: 16 }} />
              Instant Generation
            </Box>
            <Box
              sx={{
                position: 'absolute',
                top: '-32px',
                right: '25%',
                backgroundColor: 'secondary.main',
                color: 'secondary.contrastText',
                px: 2,
                py: 1.5,
                borderRadius: '12px',
                fontSize: '0.875rem',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                boxShadow: (theme) =>
                  `0 8px 24px ${theme.palette.secondary.main}4D`,
                animation: 'owl-float 8s ease-in-out infinite',
                animationDelay: '1s',
              }}
            >
              <GpsFixed sx={{ fontSize: 16 }} />
              Standards Aligned
            </Box>
            <Box
              sx={{
                position: 'absolute',
                top: '16px',
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: 'background.paper',
                color: 'text.primary',
                px: 1.5,
                py: 1,
                borderRadius: '8px',
                fontSize: '0.75rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                border: '2px solid',
                borderColor: 'divider',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                animation: 'owl-float 8s ease-in-out infinite',
                animationDelay: '2s',
              }}
            >
              <People sx={{ fontSize: 12 }} />
              50K+ Students
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;

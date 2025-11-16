import { ArrowForward } from '@mui/icons-material';
import { Box, Button, Container, Grid, Typography } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { ImageWithFallback } from '../ImageWithFallback';

const CTASection: React.FC = () => {
  const navigate = useNavigate();
  const stats = [
    { number: '50K+', label: 'Students Getting AI Help' },
    { number: '2K+', label: 'Teachers Using AI Tools' },
    { number: '500K+', label: 'AI-Generated Questions' },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: 10,
        px: 2,
        background: (theme) =>
          `linear-gradient(135deg, rgba(45, 39, 35, 0.3) 0%, ${theme.palette.background.default} 100%)`,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          backgroundSize: '24px 24px',
          backgroundImage: (
            theme
          ) => `linear-gradient(${theme.palette.divider} 1px, transparent 1px),
                           linear-gradient(90deg, ${theme.palette.divider} 1px, transparent 1px)`,
          opacity: 0.1,
        },
      }}
    >
      <Container
        maxWidth="md"
        sx={{ textAlign: 'center', position: 'relative', zIndex: 10 }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {/* Owl Image */}
          <Box
            sx={{ position: 'relative', display: 'inline-block', mx: 'auto' }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1551793002-a88b164b32fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvd2wlMjBmbHlpbmclMjBzcHJlYWQlMjB3aW5nc3xlbnwxfHx8fDE3NTk1MTI0MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Owl flying with spread wings"
              style={{
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '4px solid',
                borderColor: 'primary.main',
                animation: 'owl-float 8s ease-in-out infinite',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                inset: '-20px',
                background: (theme) =>
                  `conic-gradient(from 0deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main}, ${theme.palette.primary.main})`,
                borderRadius: '50%',
                opacity: 0.3,
                animation: 'rotate 10s linear infinite',
                zIndex: -1,
              }}
            />
          </Box>

          {/* Main CTA Content */}
          <Box>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                fontWeight: 'bold',
                background: (theme) =>
                  `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 3,
              }}
            >
              Ready to Transform Your Classroom?
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{
                maxWidth: '600px',
                mx: 'auto',
                lineHeight: 1.6,
                mb: 4,
              }}
            >
              Join thousands of educators using AI to create smarter content,
              provide instant student support, and gain insights that drive
              learning success.
            </Typography>
          </Box>

          {/* CTA Buttons */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 2,
              justifyContent: 'center',
              mb: 4,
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
              Start Free Today
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate(ROUTES.LOGIN)}
              size="large"
              sx={{
                px: 4,
                py: 2,
                fontSize: '1.125rem',
                borderWidth: '2px',
              }}
            >
              Sign In
            </Button>
          </Box>

          {/* Stats */}
          <Grid container spacing={4} sx={{ mt: 2 }}>
            {stats.map((stat, index) => (
              <Grid size={{ xs: 12, sm: 4 }} key={index}>
                <Box>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 'bold',
                      color: 'primary.main',
                      mb: 1,
                    }}
                  >
                    {stat.number}
                  </Typography>
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ fontWeight: 500 }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default CTASection;

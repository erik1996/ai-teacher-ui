import {
  ArrowForward,
  BarChart,
  Lightbulb,
  Psychology,
  Share,
} from '@mui/icons-material';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';

const HowItWorksSection: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const steps = [
    {
      step: '01',
      icon: <Psychology sx={{ fontSize: 48 }} />,
      title: 'AI Content Generation',
      description:
        'Create assignments, quizzes, homework, and assessments with AI. Just describe your needs - topic, difficulty, learning objectives - and get curriculum-aligned content instantly. Supports all subjects and grade levels.',
      gradient: (theme: any) =>
        `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    },
    {
      step: '02',
      icon: <Share sx={{ fontSize: 48 }} />,
      title: 'Smart Student Experience',
      description:
        'Students complete activities and get instant AI explanations for each question. Wrong answers trigger personalized explanations with step-by-step guidance and examples.',
      gradient: (theme: any) =>
        `linear-gradient(135deg, ${theme.palette.secondary.main}, ${theme.palette.primary.main})`,
    },
    {
      step: '03',
      icon: <BarChart sx={{ fontSize: 48 }} />,
      title: 'Intelligent Analytics & Adaptation',
      description:
        'View analytics at student and class levels. AI identifies common mistakes and knowledge gaps, then auto-generates targeted practice materials to address specific learning needs.',
      gradient: (theme: any) =>
        `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
    },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: 10,
        px: 2,
        backgroundColor: 'rgba(45, 39, 35, 0.2)',
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: 10 }}>
          <Chip
            icon={<Lightbulb />}
            label="Simple Process"
            color="primary"
            sx={{ mb: 3 }}
          />
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              background: (theme) =>
                `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 3,
            }}
          >
            How It Works
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{
              maxWidth: '600px',
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Powerful AI-driven workflow that adapts to every student's learning
            needs
          </Typography>
        </Box>

        {/* Steps Grid */}
        <Grid container spacing={4}>
          {steps.map((item, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Box sx={{ position: 'relative', height: '100%' }}>
                <Card
                  sx={{
                    p: 4,
                    height: '100%',
                    textAlign: 'center',
                    opacity: isLoaded ? 1 : 0,
                    transform: isLoaded ? 'translateY(0)' : 'translateY(50px)',
                    transition: `all 0.6s ease ${0.2 * (index + 1)}s`,
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'translateY(-16px) scale(1.02)',
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: '-100%',
                      width: '100%',
                      height: '100%',
                      background:
                        'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                      transition: 'left 0.6s ease',
                    },
                    '&:hover::before': {
                      left: '100%',
                    },
                  }}
                >
                  <CardContent sx={{ p: 0 }}>
                    {/* Icon Container */}
                    <Box sx={{ position: 'relative', mb: 3 }}>
                      <Box
                        sx={{
                          width: 96,
                          height: 96,
                          background: item.gradient,
                          borderRadius: '16px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mx: 'auto',
                          color: 'primary.contrastText',
                          boxShadow: (theme) =>
                            `0 8px 24px ${theme.palette.primary.main}4D`,
                          transition: 'transform 0.3s ease',
                          '&:hover': {
                            transform: 'scale(1.1)',
                          },
                        }}
                      >
                        {item.icon}
                      </Box>
                      <Box
                        sx={{
                          position: 'absolute',
                          top: '-12px',
                          right: '-12px',
                          width: 48,
                          height: 48,
                          backgroundColor: 'primary.main',
                          color: 'primary.contrastText',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.125rem',
                          fontWeight: 'bold',
                          boxShadow: (theme) =>
                            `0 4px 12px ${theme.palette.primary.main}4D`,
                          animation: 'owl-breathe 4s ease-in-out infinite',
                        }}
                      >
                        {item.step}
                      </Box>
                    </Box>

                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 'bold',
                        mb: 2,
                        color: 'text.primary',
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={{
                        lineHeight: 1.6,
                      }}
                    >
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>

                {/* Arrow between steps */}
                {index < steps.length - 1 && (
                  <Box
                    sx={{
                      display: { xs: 'none', md: 'block' },
                      position: 'absolute',
                      top: '50%',
                      right: '-24px',
                      transform: 'translateY(-50%)',
                      zIndex: 10,
                    }}
                  >
                    <ArrowForward
                      sx={{
                        fontSize: 32,
                        color: 'primary.main',
                        animation: 'owl-float 8s ease-in-out infinite',
                      }}
                    />
                  </Box>
                )}
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default HowItWorksSection;

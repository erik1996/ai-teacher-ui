import { AccessTime, Download, School, Visibility } from '@mui/icons-material';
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

const BenefitsSection: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const benefits = [
    {
      icon: <AccessTime sx={{ fontSize: 40 }} />,
      emoji: '🚀',
      title: '8+ Hours Saved Weekly',
      description:
        'AI creates assignments, quizzes, and homework in seconds. No more manual worksheet creation or grading preparation.',
      gradient:
        'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(205, 133, 63, 0.2))',
    },
    {
      icon: <School sx={{ fontSize: 40 }} />,
      emoji: '🧠',
      title: 'Smart AI Explanations',
      description:
        'Students get instant, personalized explanations for each question. AI adapts to their learning style and provides step-by-step guidance.',
      gradient:
        'linear-gradient(135deg, rgba(205, 133, 63, 0.2), rgba(218, 165, 32, 0.2))',
    },
    {
      icon: <Visibility sx={{ fontSize: 40 }} />,
      emoji: '📊',
      title: 'Predictive Analytics',
      description:
        'View detailed student and class-level analytics. AI identifies struggling concepts and predicts learning gaps before they become problems.',
      gradient:
        'linear-gradient(135deg, rgba(218, 165, 32, 0.2), rgba(184, 134, 11, 0.2))',
    },
    {
      icon: <Download sx={{ fontSize: 40 }} />,
      emoji: '🎯',
      title: 'Adaptive Content Generation',
      description:
        'AI analyzes student mistakes to automatically generate targeted practice materials and remediation exercises for individuals or whole class.',
      gradient:
        'linear-gradient(135deg, rgba(184, 134, 11, 0.2), rgba(205, 133, 63, 0.2))',
    },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: 10,
        px: 2,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(135deg, #1a1611 0%, rgba(45, 39, 35, 0.3) 100%)',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: 10 }}>
          <Chip
            icon={<School />}
            label="Teacher Benefits"
            sx={{
              backgroundColor: 'rgba(218, 165, 32, 0.1)',
              border: '1px solid rgba(218, 165, 32, 0.2)',
              color: '#daa520',
              borderRadius: '50px',
              mb: 3,
              '& .MuiChip-icon': {
                color: '#daa520',
              },
            }}
          />
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #daa520, #cd853f)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 3,
            }}
          >
            Why Teachers Love Owl
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: '#c8bc8b',
              maxWidth: '600px',
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            AI-powered teaching that adapts to every student and transforms
            learning outcomes
          </Typography>
        </Box>

        {/* Benefits Grid */}
        <Grid container spacing={3}>
          {benefits.map((benefit, index) => (
            <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={index}>
              <Card
                sx={{
                  background: benefit.gradient,
                  border: '2px solid rgba(218, 165, 32, 0.2)',
                  borderRadius: '16px',
                  p: 3,
                  height: '100%',
                  backdropFilter: 'blur(8px)',
                  opacity: isLoaded ? 1 : 0,
                  transform: isLoaded ? 'translateY(0)' : 'translateY(50px)',
                  transition: `all 0.6s ease ${0.1 * (index + 1)}s`,
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-8px) scale(1.02)',
                    boxShadow: '0 20px 40px rgba(218, 165, 32, 0.2)',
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
                  {/* Icon and Emoji Row */}
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        backgroundColor: 'rgba(218, 165, 32, 0.1)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid rgba(218, 165, 32, 0.2)',
                        animation: 'owl-breathe 4s ease-in-out infinite',
                        color: '#daa520',
                      }}
                    >
                      {benefit.icon}
                    </Box>
                    <Typography
                      sx={{
                        fontSize: '3rem',
                        animation: 'owl-float 8s ease-in-out infinite',
                      }}
                    >
                      {benefit.emoji}
                    </Typography>
                  </Box>

                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      mb: 2,
                      color: '#f5f1eb',
                    }}
                  >
                    {benefit.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#c8bc8b',
                      lineHeight: 1.6,
                    }}
                  >
                    {benefit.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default BenefitsSection;

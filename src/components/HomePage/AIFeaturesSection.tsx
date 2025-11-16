import {
  Analytics,
  AutoFixHigh,
  CheckCircle,
  ExpandMore,
  Psychology,
  QuestionAnswer,
} from '@mui/icons-material';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Card,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

const AIFeaturesSection: React.FC = () => {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState<string | false>('panel1');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  const aiFeatures = [
    {
      id: 'panel1',
      icon: <Psychology sx={{ fontSize: 32 }} />,
      title: 'Intelligent Content Creation',
      subtitle: 'Generate any educational content in seconds',
      details: [
        'Create assignments, quizzes, worksheets, and homework for any subject',
        'Specify difficulty level, learning objectives, and question types',
        'Automatically align with curriculum standards (Common Core, NGSS, etc.)',
        'Generate multiple versions to prevent cheating',
        'Support for all subjects: Math, Science, English, History, and more',
      ],
      gradient: 'linear-gradient(135deg, #daa520, #cd853f)',
    },
    {
      id: 'panel2',
      icon: <QuestionAnswer sx={{ fontSize: 32 }} />,
      title: 'Real-time AI Explanations',
      subtitle: 'Every student gets personalized help',
      details: [
        'Instant explanations for every question attempt',
        'Step-by-step breakdowns for complex problems',
        'Multiple explanation styles (visual, verbal, examples)',
        'Adaptive difficulty based on student comprehension',
        'Hints and guidance without giving away answers',
      ],
      gradient: 'linear-gradient(135deg, #cd853f, #daa520)',
    },
    {
      id: 'panel3',
      icon: <Analytics sx={{ fontSize: 32 }} />,
      title: 'Advanced Learning Analytics',
      subtitle: 'Data-driven insights for better teaching',
      details: [
        'Individual student progress tracking and learning paths',
        'Class-wide performance analytics and trend identification',
        'Knowledge gap detection with predictive insights',
        'Time-on-task analysis and engagement metrics',
        'Detailed reporting for parents and administrators',
      ],
      gradient: 'linear-gradient(135deg, #daa520, #b8860b)',
    },
    {
      id: 'panel4',
      icon: <AutoFixHigh sx={{ fontSize: 32 }} />,
      title: 'Adaptive Content Generation',
      subtitle: 'AI learns from mistakes to create targeted practice',
      details: [
        'Analyze student errors to identify specific skill gaps',
        'Auto-generate remediation exercises for struggling concepts',
        'Create enrichment activities for advanced learners',
        'Generate review materials before tests and assessments',
        'Personalized learning paths based on individual needs',
      ],
      gradient: 'linear-gradient(135deg, #b8860b, #daa520)',
    },
  ];

  const stats = [
    { label: 'Content Types', value: '50+', icon: '📚' },
    { label: 'Languages Supported', value: '25+', icon: '🌍' },
    { label: 'AI Accuracy', value: '99.2%', icon: '🎯' },
    { label: 'Response Time', value: '<2s', icon: '⚡' },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: 12,
        px: 2,
        background:
          'linear-gradient(135deg, rgba(45, 39, 35, 0.4) 0%, #1a1611 50%, rgba(45, 39, 35, 0.2) 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Chip
            icon={<AutoFixHigh />}
            label="AI-Powered Features"
            sx={{
              backgroundColor: 'rgba(218, 165, 32, 0.1)',
              border: '1px solid rgba(218, 165, 32, 0.2)',
              color: '#daa520',
              borderRadius: '50px',
              mb: 3,
              px: 2,
              py: 1,
              fontSize: '1rem',
              fontWeight: 600,
              '& .MuiChip-icon': {
                color: '#daa520',
              },
            }}
          />
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #daa520, #cd853f)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 3,
            }}
          >
            Advanced AI Capabilities
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: '#c8bc8b',
              maxWidth: '800px',
              mx: 'auto',
              lineHeight: 1.6,
              mb: 6,
            }}
          >
            Discover how Owl's cutting-edge AI transforms teaching and learning
            with intelligent features designed for modern education.
          </Typography>

          {/* Stats Grid */}
          <Grid container spacing={3} sx={{ mb: 8 }}>
            {stats.map((stat, index) => (
              <Grid size={{ xs: 6, md: 3 }} key={index}>
                <Card
                  sx={{
                    backgroundColor: 'rgba(45, 39, 35, 0.6)',
                    border: '2px solid rgba(218, 165, 32, 0.2)',
                    borderRadius: '16px',
                    p: 3,
                    textAlign: 'center',
                    backdropFilter: 'blur(10px)',
                    opacity: isLoaded ? 1 : 0,
                    transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
                    transition: `all 0.6s ease ${0.1 * (index + 1)}s`,
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 30px rgba(218, 165, 32, 0.2)',
                    },
                  }}
                >
                  <Typography sx={{ fontSize: '2rem', mb: 1 }}>
                    {stat.icon}
                  </Typography>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 'bold',
                      color: '#daa520',
                      mb: 0.5,
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#c8bc8b',
                      fontWeight: 500,
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* AI Features Accordion */}
        <Box sx={{ maxWidth: '900px', mx: 'auto' }}>
          {aiFeatures.map((feature, index) => (
            <Accordion
              key={feature.id}
              expanded={expanded === feature.id}
              onChange={handleChange(feature.id)}
              sx={{
                backgroundColor: 'rgba(45, 39, 35, 0.6)',
                border: '2px solid rgba(218, 165, 32, 0.2)',
                borderRadius: '16px !important',
                mb: 2,
                overflow: 'hidden',
                backdropFilter: 'blur(10px)',
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(50px)',
                transition: `all 0.6s ease ${0.2 * (index + 1)}s`,
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 12px 30px rgba(218, 165, 32, 0.15)',
                },
                '&:before': {
                  display: 'none',
                },
                '&.Mui-expanded': {
                  margin: '0 0 16px 0',
                  boxShadow: '0 12px 30px rgba(218, 165, 32, 0.25)',
                },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMore sx={{ color: '#daa520' }} />}
                sx={{
                  background: feature.gradient,
                  color: '#1a1611',
                  py: 2,
                  px: 3,
                  '& .MuiAccordionSummary-content': {
                    alignItems: 'center',
                    gap: 2,
                  },
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    backgroundColor: 'rgba(26, 22, 17, 0.2)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#1a1611',
                  }}
                >
                  {feature.icon}
                </Box>
                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      color: '#1a1611',
                      mb: 0.5,
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(26, 22, 17, 0.8)',
                      fontWeight: 500,
                    }}
                  >
                    {feature.subtitle}
                  </Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  p: 4,
                  backgroundColor: 'rgba(26, 22, 17, 0.3)',
                }}
              >
                <Stack spacing={2}>
                  {feature.details.map((detail, detailIndex) => (
                    <Box
                      key={detailIndex}
                      sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 2,
                      }}
                    >
                      <CheckCircle
                        sx={{
                          color: '#daa520',
                          fontSize: 20,
                          mt: 0.2,
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        variant="body1"
                        sx={{
                          color: '#c8bc8b',
                          lineHeight: 1.6,
                        }}
                      >
                        {detail}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>

        {/* CTA */}
        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Typography
            variant="h5"
            sx={{
              color: '#c8bc8b',
              mb: 4,
              maxWidth: '600px',
              mx: 'auto',
            }}
          >
            Ready to experience the future of AI-powered education?
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate(ROUTES.REGISTER)}
            sx={{
              background: 'linear-gradient(135deg, #daa520, #cd853f)',
              color: '#1a1611',
              px: 6,
              py: 2,
              fontSize: '1.125rem',
              fontWeight: 'bold',
              borderRadius: '12px',
              boxShadow: '0 8px 24px rgba(218, 165, 32, 0.3)',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 12px 30px rgba(218, 165, 32, 0.4)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Try Owl AI for Free
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default AIFeaturesSection;

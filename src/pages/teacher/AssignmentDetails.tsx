import { ArrowBack, Edit, Visibility } from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Grid,
  IconButton,
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../api/api';
import { Answer, Question } from '../../types/question';

type AssignmentDetails = {
  id: number;
  name: string;
  cefr_level: string;
  focus_areas: {
    grammar?: string[];
    vocabulary?: string[];
  };
  questions: {
    grammar?: Question[];
    vocabulary?: Question[];
  };
  answers: {
    grammar?: Answer[];
    vocabulary?: Answer[];
  };
  question_counts: {
    grammar?: number;
    vocabulary?: number;
  };
  created_at: string;
};

const AssignmentDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [assignment, setAssignment] = useState<AssignmentDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAssignmentDetails = async () => {
    if (!id) {
      setError('Assignment ID is required');
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const response = await api.assignment.getAssignmentDetails({
        id: parseInt(id),
      });
      setAssignment(response.data);
    } catch (error: any) {
      console.error('Failed to fetch assignment details:', error);
      setError('Failed to load assignment details. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAssignmentDetails();
  }, [id]);

  const getQuestionTypeLabel = (type: string) => {
    switch (type) {
      case 'multiple_choice':
        return 'Multiple Choice';
      case 'fill_in_blanks':
        return 'Fill in the Blanks';
      case 'sentence_ordering':
        return 'Sentence Ordering';
      case 'context_clues':
        return 'Context Clues';
      case 'synonyms_antonyms':
        return 'Synonyms/Antonyms';
      case 'odd_one_out':
        return 'Odd One Out';
      default:
        return type;
    }
  };

  const getQuestionTypeCounts = (questions: Question[]) => {
    const counts: Record<string, number> = {};
    questions.forEach((question) => {
      counts[question.type] = (counts[question.type] || 0) + 1;
    });
    return counts;
  };

  const handleCategoryClick = (category: 'grammar' | 'vocabulary') => {
    navigate(`/teacher/assignments/${assignment?.id}/${category}`);
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/teacher/assignments')}
          sx={{ mb: 3 }}
        >
          Back to Assignments
        </Button>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!assignment) {
    return (
      <Box>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/teacher/assignments')}
          sx={{ mb: 3 }}
        >
          Back to Assignments
        </Button>
        <Alert severity="warning">Assignment not found</Alert>
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 4,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate('/teacher/assignments')}
            variant="outlined"
          >
            Back to Assignments
          </Button>
          <Typography variant="h4" component="h1">
            {assignment.name}
          </Typography>
          <Chip label={assignment.cefr_level} color="primary" size="medium" />
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton color="primary" title="View Details">
            <Visibility />
          </IconButton>
          <IconButton color="primary" title="Edit Assignment">
            <Edit />
          </IconButton>
        </Box>
      </Box>

      {/* Assignment Information */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Assignment Information
          </Typography>

          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              <strong>CEFR Level:</strong> {assignment.cefr_level}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              <strong>Created:</strong>{' '}
              {new Date(assignment.created_at).toLocaleDateString()}
            </Typography>
          </Box>

          {/* Current Focus Areas */}
          <Typography variant="h6" gutterBottom>
            Focus Areas
          </Typography>

          {assignment.focus_areas.grammar &&
            assignment.focus_areas.grammar.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="primary" gutterBottom>
                  Grammar ({assignment.question_counts.grammar || 0} questions)
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {assignment.focus_areas.grammar.map((area, index) => (
                    <Chip
                      key={index}
                      label={area}
                      variant="outlined"
                      color="primary"
                      size="small"
                    />
                  ))}
                </Box>
              </Box>
            )}

          {assignment.focus_areas.vocabulary &&
            assignment.focus_areas.vocabulary.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="secondary" gutterBottom>
                  Vocabulary ({assignment.question_counts.vocabulary || 0}{' '}
                  questions)
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {assignment.focus_areas.vocabulary.map((area, index) => (
                    <Chip
                      key={index}
                      label={area}
                      variant="outlined"
                      color="secondary"
                      size="small"
                    />
                  ))}
                </Box>
              </Box>
            )}
        </CardContent>
      </Card>

      {/* Categories Summary */}
      <Grid container spacing={3}>
        {/* Grammar Category */}
        {assignment.questions.grammar &&
          assignment.questions.grammar.length > 0 && (
            <Grid size={{ xs: 12, md: 6 }}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  },
                }}
                onClick={() => handleCategoryClick('grammar')}
              >
                <CardContent>
                  <Typography variant="h6" gutterBottom color="primary">
                    Grammar Category
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    Click to view questions
                  </Typography>

                  <Box sx={{ mb: 3 }}>
                    <Typography variant="h4" color="primary" sx={{ mb: 1 }}>
                      {assignment.questions.grammar.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Questions
                    </Typography>
                  </Box>

                  <Typography variant="subtitle1" gutterBottom>
                    Question Types:
                  </Typography>

                  {(() => {
                    const typeCounts = getQuestionTypeCounts(
                      assignment.questions.grammar
                    );
                    return Object.entries(typeCounts).map(([type, count]) => (
                      <Box
                        key={type}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          mb: 1,
                        }}
                      >
                        <Typography variant="body2">
                          {getQuestionTypeLabel(type)}
                        </Typography>
                        <Chip
                          label={count}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      </Box>
                    ));
                  })()}
                </CardContent>
              </Card>
            </Grid>
          )}

        {/* Vocabulary Category */}
        {assignment.questions.vocabulary &&
          assignment.questions.vocabulary.length > 0 && (
            <Grid size={{ xs: 12, md: 6 }}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  },
                }}
                onClick={() => handleCategoryClick('vocabulary')}
              >
                <CardContent>
                  <Typography variant="h6" gutterBottom color="secondary">
                    Vocabulary Category
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    Click to view questions
                  </Typography>

                  <Box sx={{ mb: 3 }}>
                    <Typography variant="h4" color="secondary" sx={{ mb: 1 }}>
                      {assignment.questions.vocabulary.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Questions
                    </Typography>
                  </Box>

                  <Typography variant="subtitle1" gutterBottom>
                    Question Types:
                  </Typography>

                  {(() => {
                    const typeCounts = getQuestionTypeCounts(
                      assignment.questions.vocabulary
                    );
                    return Object.entries(typeCounts).map(([type, count]) => (
                      <Box
                        key={type}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          mb: 1,
                        }}
                      >
                        <Typography variant="body2">
                          {getQuestionTypeLabel(type)}
                        </Typography>
                        <Chip
                          label={count}
                          size="small"
                          color="secondary"
                          variant="outlined"
                        />
                      </Box>
                    ));
                  })()}
                </CardContent>
              </Card>
            </Grid>
          )}
      </Grid>
    </Box>
  );
};

export default AssignmentDetails;

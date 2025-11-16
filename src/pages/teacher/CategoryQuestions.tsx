import {
  ArrowBack,
  Edit,
  EditNote,
  Quiz,
  Visibility,
  VisibilityOff,
} from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../api/api';
import { QuestionRenderer } from '../../components/questions';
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

const CategoryQuestions: React.FC = () => {
  const { id, category } = useParams<{
    id: string;
    category: 'grammar' | 'vocabulary';
  }>();
  const navigate = useNavigate();
  const [assignment, setAssignment] = useState<AssignmentDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Question mode states
  const [editable, setEditable] = useState(false);
  const [view, setView] = useState(true);
  const [take, setTake] = useState(false);
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false);

  // Global save states
  const [editedQuestions, setEditedQuestions] = useState<Record<number, any>>(
    {}
  );
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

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

  const getAnswerForQuestion = (questionId: number): Answer | undefined => {
    if (!assignment || !category) return undefined;
    const answers = assignment.answers[category];
    return answers?.find((answer) => answer.question_id === questionId);
  };

  // Mode change handlers
  const handleModeChange = (mode: 'editable' | 'view' | 'take') => {
    // Reset all modes
    setEditable(false);
    setView(false);
    setTake(false);

    // Set the selected mode
    switch (mode) {
      case 'editable':
        setEditable(true);
        break;
      case 'view':
        setView(true);
        break;
      case 'take':
        setTake(true);
        break;
    }
  };

  const handleShowCorrectAnswerToggle = () => {
    setShowCorrectAnswer(!showCorrectAnswer);
  };

  // Handle data changes from question components
  const handleQuestionDataChange = (questionId: number, data: any) => {
    setEditedQuestions((prev) => ({
      ...prev,
      [questionId]: data,
    }));
  };

  // Global save handler
  const handleSaveAll = async () => {
    try {
      setIsSaving(true);
      setSaveSuccess(false);

      const questionsToUpdate = Object.values(editedQuestions);

      if (questionsToUpdate.length === 0) {
        console.log('No changes to save');
        return;
      }

      // Make batch API call
      await api.question.batchUpdateQuestions({ questions: questionsToUpdate });

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);

      // Clear edited questions after successful save
      setEditedQuestions({});
    } catch (error) {
      console.error('Failed to save questions:', error);
    } finally {
      setIsSaving(false);
    }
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
          onClick={() => navigate(`/teacher/assignments/${id}`)}
          sx={{ mb: 3 }}
        >
          Back to Assignment
        </Button>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!assignment || !category) {
    return (
      <Box>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate(`/teacher/assignments/${id}`)}
          sx={{ mb: 3 }}
        >
          Back to Assignment
        </Button>
        <Alert severity="warning">Assignment or category not found</Alert>
      </Box>
    );
  }

  const questions = assignment.questions[category] || [];
  const categoryColor = category === 'grammar' ? 'primary' : 'secondary';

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
            onClick={() => navigate(`/teacher/assignments/${id}`)}
            variant="outlined"
          >
            Back to Assignment
          </Button>
          <Typography variant="h4" component="h1">
            {assignment.name} -{' '}
            {category.charAt(0).toUpperCase() + category.slice(1)} Questions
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

      {/* Mode Controls */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Question Mode Controls
          </Typography>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              flexWrap: 'wrap',
            }}
          >
            {/* Mode Toggle Buttons */}
            <Box>
              <Typography variant="subtitle2" gutterBottom>
                Mode:
              </Typography>
              <ToggleButtonGroup
                value={editable ? 'editable' : view ? 'view' : 'take'}
                exclusive
                onChange={(_, value) => value && handleModeChange(value)}
                size="small"
              >
                <ToggleButton value="view">
                  <Tooltip title="View Mode - Read-only display">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Visibility />
                      View
                    </Box>
                  </Tooltip>
                </ToggleButton>
                <ToggleButton value="editable">
                  <Tooltip title="Edit Mode - Allow editing questions">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <EditNote />
                      Edit
                    </Box>
                  </Tooltip>
                </ToggleButton>
                <ToggleButton value="take">
                  <Tooltip title="Take Mode - Interactive quiz mode">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Quiz />
                      Take Quiz
                    </Box>
                  </Tooltip>
                </ToggleButton>
              </ToggleButtonGroup>
            </Box>

            {/* Show Correct Answer Toggle */}
            <Box>
              <Typography variant="subtitle2" gutterBottom>
                Answers:
              </Typography>
              <Button
                variant={showCorrectAnswer ? 'contained' : 'outlined'}
                color={showCorrectAnswer ? 'success' : 'primary'}
                onClick={handleShowCorrectAnswerToggle}
                startIcon={
                  showCorrectAnswer ? <Visibility /> : <VisibilityOff />
                }
                size="small"
              >
                {showCorrectAnswer ? 'Hide Answers' : 'Show Answers'}
              </Button>
            </Box>

            {/* Mode Description */}
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="body2" color="text.secondary">
                {editable && 'Edit Mode: Modify question text and options'}
                {view &&
                  !showCorrectAnswer &&
                  'View Mode: Read-only display of questions'}
                {view &&
                  showCorrectAnswer &&
                  'View Mode: Read-only display with correct answers'}
                {take &&
                  !showCorrectAnswer &&
                  'Take Mode: Interactive quiz - select your answers'}
                {take &&
                  showCorrectAnswer &&
                  'Take Mode: Interactive quiz with correct answers shown'}
              </Typography>
            </Box>
          </Box>

          {/* Global Save Button - Only show in edit mode */}
          {editable && (
            <Box
              sx={{
                mt: 3,
                pt: 3,
                borderTop: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSaveAll}
                  disabled={
                    isSaving || Object.keys(editedQuestions).length === 0
                  }
                  startIcon={isSaving ? <CircularProgress size={20} /> : null}
                  size="large"
                >
                  {isSaving ? 'Saving All Changes...' : 'Save All Changes'}
                </Button>
                {saveSuccess && (
                  <Typography variant="body2" color="success.main">
                    ✓ All changes saved successfully!
                  </Typography>
                )}
                {Object.keys(editedQuestions).length > 0 && !isSaving && (
                  <Typography variant="body2" color="text.secondary">
                    {Object.keys(editedQuestions).length} question(s) have
                    unsaved changes
                  </Typography>
                )}
              </Box>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Category Information */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {category?.charAt(0).toUpperCase() + category?.slice(1)} Category
            Information
          </Typography>

          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              <strong>CEFR Level:</strong> {assignment?.cefr_level}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              <strong>Total Questions:</strong> {questions.length}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              <strong>Created:</strong>{' '}
              {assignment &&
                new Date(assignment.created_at).toLocaleDateString()}
            </Typography>
          </Box>

          {/* Focus Areas */}
          {assignment?.focus_areas[category!] &&
            assignment.focus_areas[category!]!.length > 0 && (
              <Box>
                <Typography variant="h6" gutterBottom>
                  Focus Areas
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {assignment.focus_areas[category!]!.map(
                    (area: string, index: number) => (
                      <Chip
                        key={index}
                        label={area}
                        variant="outlined"
                        color={categoryColor}
                        size="small"
                      />
                    )
                  )}
                </Box>
              </Box>
            )}
        </CardContent>
      </Card>

      {/* Questions */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {questions.map((question, index) => {
          const answer = getAnswerForQuestion(question.id);
          return (
            <QuestionRenderer
              key={question.id}
              question={question}
              answer={answer}
              questionNumber={index + 1}
              categoryColor={categoryColor}
              editable={editable}
              view={view}
              take={take}
              showCorrectAnswer={showCorrectAnswer}
              onDataChange={(data) =>
                handleQuestionDataChange(question.id, data)
              }
            />
          );
        })}
      </Box>

      {questions.length === 0 && (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No {category} questions found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              This assignment doesn't have any {category} questions.
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default CategoryQuestions;

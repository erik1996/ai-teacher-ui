import { Box, Card, Chip, TextField, Typography } from '@mui/material';
import React, { useState } from 'react';
import { QuestionProps } from '../../types/question';

const FillInBlanksQuestion: React.FC<QuestionProps> = ({
  question,
  answer,
  questionNumber,
  categoryColor,
  editable = false,
  view = true,
  take = false,
  showCorrectAnswer = false,
  onDataChange,
}) => {
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [editedQuestion, setEditedQuestion] = useState(question.question);
  const [editedAnswer, setEditedAnswer] = useState({
    correct_answer: answer?.correct_answer || '',
    explanation: answer?.explanation || '',
  });
  const [editedAnswers, setEditedAnswers] = useState<string[]>([]);

  // Parse question text to find blanks (represented by underscores or brackets)
  const parseQuestionWithBlanks = (questionText: string) => {
    // Split by common blank patterns: ___, [blank], {blank}, etc.
    const blankPattern = /(_____|___|\[blank\]|\{blank\}|\[.*?\]|\{.*?\})/gi;
    const parts = questionText.split(blankPattern);

    let blankIndex = 0;
    return parts
      .filter((part) => part !== '') // Remove empty strings
      .map((part, index) => {
        if (blankPattern.test(part)) {
          return { type: 'blank' as const, index: blankIndex++ };
        }
        return { type: 'text' as const, content: part };
      });
  };

  const questionParts = parseQuestionWithBlanks(question.question);
  const blankCount = questionParts.filter(
    (part) => part.type === 'blank'
  ).length;

  // Parse edited question for edit mode
  const editedQuestionParts = parseQuestionWithBlanks(editedQuestion);
  const editedBlankCount = editedQuestionParts.filter(
    (part) => part.type === 'blank'
  ).length;

  // Initialize user answers array
  React.useEffect(() => {
    if (take && userAnswers.length !== blankCount) {
      setUserAnswers(new Array(blankCount).fill(''));
    }
  }, [take, blankCount]);

  // Initialize edited answers array for edit mode
  React.useEffect(() => {
    if (editable && editedAnswers.length !== editedBlankCount) {
      setEditedAnswers(new Array(editedBlankCount).fill(''));
    }
  }, [editable, editedBlankCount]);

  // Notify parent of data changes
  React.useEffect(() => {
    if (onDataChange && editable) {
      onDataChange({
        id: question.id,
        question: editedQuestion,
        correct_answer: editedAnswers,
        explanation: editedAnswer.explanation,
      });
    }
  }, [
    editedQuestion,
    editedAnswers,
    editedAnswer.explanation,
    onDataChange,
    editable,
    question.id,
  ]);
  return (
    <Card sx={{ p: 3 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          mb: 2,
        }}
      >
        <Typography variant="h6" color={categoryColor}>
          Question {questionNumber}
        </Typography>
        <Chip
          label="Fill in the Blanks"
          size="small"
          color={categoryColor}
          variant="outlined"
        />
      </Box>

      {/* Question Text */}
      {editable ? (
        // Edit mode with interactive blanks
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" gutterBottom>
            Question Text (use _____ for blanks):
          </Typography>
          <Box sx={{ mb: 2 }}>
            <TextField
              fullWidth
              multiline
              value={editedQuestion}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEditedQuestion(e.target.value)
              }
              variant="outlined"
              placeholder="Enter your question text here. Use _____ to create blanks."
            />
          </Box>

          {/* Preview of parsed question with interactive blanks */}
          {editedQuestionParts.some((part) => part.type === 'blank') && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" gutterBottom>
                Preview:
              </Typography>
              <Typography
                variant="body1"
                sx={{ fontSize: '1.1rem', lineHeight: 2.5 }}
              >
                {editedQuestionParts.map((part, index) => {
                  if (part.type === 'blank') {
                    return (
                      <TextField
                        key={index}
                        value={editedAnswers[part.index] || ''}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                          const newAnswers = [...editedAnswers];
                          newAnswers[part.index] = e.target.value;
                          setEditedAnswers(newAnswers);
                        }}
                        variant="outlined"
                        size="small"
                        sx={{
                          mx: 0.5,
                          minWidth: 80,
                          maxWidth: 150,
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: 'transparent',
                            border: 'none',
                            borderBottom: '2px dashed',
                            borderBottomColor: 'primary.main',
                            borderRadius: 0,
                            '&:hover': {
                              borderBottomColor: 'primary.dark',
                            },
                            '&.Mui-focused': {
                              borderBottomColor: 'primary.dark',
                              borderBottomWidth: '2px',
                            },
                            '& fieldset': {
                              border: 'none',
                            },
                          },
                          '& .MuiOutlinedInput-input': {
                            textAlign: 'center',
                            fontWeight: 'normal',
                            color: 'primary.main',
                            padding: '4px 8px',
                            fontSize: '1rem',
                            '&::placeholder': {
                              color: 'primary.main',
                              opacity: 0.7,
                            },
                          },
                        }}
                        placeholder="_____"
                      />
                    );
                  }
                  return (
                    <span key={index} style={{ display: 'inline' }}>
                      {part.content}
                    </span>
                  );
                })}
              </Typography>
            </Box>
          )}
        </Box>
      ) : take ? (
        // Interactive question with input fields for blanks
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="body1"
            sx={{ fontSize: '1.1rem', lineHeight: 2.5 }}
          >
            {questionParts.map((part, index) => {
              if (part.type === 'blank') {
                return (
                  <TextField
                    key={index}
                    value={userAnswers[part.index] || ''}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      const newAnswers = [...userAnswers];
                      newAnswers[part.index] = e.target.value;
                      setUserAnswers(newAnswers);
                    }}
                    variant="outlined"
                    size="small"
                    sx={{
                      mx: 0.5,
                      minWidth: 80,
                      maxWidth: 150,
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: 'transparent',
                        border: 'none',
                        borderBottom: '2px dashed',
                        borderBottomColor: 'text.primary',
                        borderRadius: 0,
                        '&:hover': {
                          borderBottomColor: 'primary.main',
                        },
                        '&.Mui-focused': {
                          borderBottomColor: 'primary.main',
                          borderBottomWidth: '2px',
                        },
                        '& fieldset': {
                          border: 'none',
                        },
                      },
                      '& .MuiOutlinedInput-input': {
                        textAlign: 'center',
                        fontWeight: 'normal',
                        color: 'text.primary',
                        padding: '4px 8px',
                        fontSize: '1rem',
                        '&::placeholder': {
                          color: 'text.secondary',
                          opacity: 0.7,
                        },
                      },
                    }}
                    placeholder="_____"
                  />
                );
              }
              return (
                <span key={index} style={{ display: 'inline' }}>
                  {part.content}
                </span>
              );
            })}
          </Typography>
        </Box>
      ) : (
        <Typography variant="body1" sx={{ mb: 3, fontSize: '1.1rem' }}>
          {question.question}
        </Typography>
      )}

      {(question.focus_grammar || question.focus_vocabulary) && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" gutterBottom>
            Focus areas:
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, ml: 2 }}>
            {(question.focus_grammar || question.focus_vocabulary)!.map(
              (area, areaIndex) => (
                <Chip
                  key={areaIndex}
                  label={area}
                  size="small"
                  color={categoryColor}
                  variant="outlined"
                />
              )
            )}
          </Box>
        </Box>
      )}

      {/* Answer Section */}
      {editable ? (
        // Editable Answer Section
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Edit Answer
          </Typography>

          {/* Correct Answer Input */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" gutterBottom>
              Correct Answers:
            </Typography>
            {editedQuestionParts
              .filter((part) => part.type === 'blank')
              .map((part, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Typography variant="body2" gutterBottom>
                    Blank {index + 1}:
                  </Typography>
                  <TextField
                    fullWidth
                    value={editedAnswers[part.index] || ''}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      const newAnswers = [...editedAnswers];
                      newAnswers[part.index] = e.target.value;
                      setEditedAnswers(newAnswers);
                    }}
                    variant="outlined"
                    placeholder={`Enter correct answer for blank ${
                      index + 1
                    }...`}
                  />
                </Box>
              ))}
          </Box>

          {/* Explanation */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" gutterBottom>
              Explanation:
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={3}
              value={editedAnswer.explanation}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEditedAnswer({
                  ...editedAnswer,
                  explanation: e.target.value,
                })
              }
              variant="outlined"
              placeholder="Enter explanation for the correct answer..."
            />
          </Box>
        </Box>
      ) : (
        answer &&
        showCorrectAnswer && (
          // View Answer Section
          <Box
            sx={{
              mt: 3,
              p: 3,
              bgcolor: 'success.light',
              borderRadius: 2,
            }}
          >
            <Typography variant="subtitle2" gutterBottom color="success.dark">
              Answer & Explanation:
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              <strong>Correct Answer:</strong>{' '}
              {Array.isArray(answer.correct_answer)
                ? answer.correct_answer.join(', ')
                : answer.correct_answer}
            </Typography>
            <Typography variant="body2">
              <strong>Explanation:</strong> {answer.explanation}
            </Typography>
          </Box>
        )
      )}

      {/* User's Answer (in take mode) */}
      {take && userAnswers.some((answer) => answer.trim() !== '') && (
        <Box
          sx={{
            mt: 3,
            p: 3,
            bgcolor: 'info.light',
            borderRadius: 2,
          }}
        >
          <Typography variant="subtitle2" gutterBottom color="info.dark">
            Your Answers:
          </Typography>
          <Typography variant="body2">
            {userAnswers.map((answer, index) => (
              <span key={index}>
                {answer || '_____'}
                {index < userAnswers.length - 1 && ', '}
              </span>
            ))}
          </Typography>
        </Box>
      )}
    </Card>
  );
};

export default FillInBlanksQuestion;

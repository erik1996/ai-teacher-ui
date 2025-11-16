import {
  Box,
  Button,
  Card,
  Chip,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from '@mui/material';
import React, { useState } from 'react';
import { QuestionProps } from '../../types/question';

const MultipleChoiceQuestion: React.FC<QuestionProps> = ({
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
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [editedQuestion, setEditedQuestion] = useState(question.question);
  const [editedOptions, setEditedOptions] = useState(question.options || []);
  const [editedAnswer, setEditedAnswer] = useState({
    correct_answer: answer?.correct_answer || 0,
    explanation: answer?.explanation || '',
  });

  // Notify parent of data changes
  React.useEffect(() => {
    if (onDataChange && editable) {
      onDataChange({
        id: question.id,
        question: editedQuestion,
        options: editedOptions,
        correct_answer: editedAnswer.correct_answer,
        explanation: editedAnswer.explanation,
      });
    }
  }, [
    editedQuestion,
    editedOptions,
    editedAnswer.correct_answer,
    editedAnswer.explanation,
    onDataChange,
    editable,
    question.id,
  ]);

  const getQuestionTypeLabel = (type: string) => {
    switch (type) {
      case 'multiple_choice':
        return 'Multiple Choice';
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
          label={getQuestionTypeLabel(question.type)}
          size="small"
          color={categoryColor}
          variant="outlined"
        />
      </Box>

      {/* Question Text */}
      {editable ? (
        <TextField
          fullWidth
          multiline
          value={editedQuestion}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setEditedQuestion(e.target.value)
          }
          variant="outlined"
          sx={{ mb: 3 }}
        />
      ) : (
        <Typography variant="body1" sx={{ mb: 3, fontSize: '1.1rem' }}>
          {question.question}
        </Typography>
      )}

      {/* Options */}
      {question.options && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" gutterBottom>
            Options:
          </Typography>

          {take ? (
            // Interactive mode - allow selection
            <RadioGroup
              value={selectedAnswer}
              onChange={(e) => setSelectedAnswer(parseInt(e.target.value))}
            >
              {question.options.map((option, optIndex) => (
                <FormControlLabel
                  key={optIndex}
                  value={optIndex}
                  control={<Radio />}
                  label={`${String.fromCharCode(65 + optIndex)}. ${option}`}
                  sx={{ mb: 1 }}
                />
              ))}
            </RadioGroup>
          ) : editable ? (
            // Editable mode - unified option management and answer selection
            <Box>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 2,
                }}
              >
                <Typography variant="subtitle2">
                  Select Correct Answer:
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => setEditedOptions([...editedOptions, ''])}
                  sx={{ minWidth: 'auto' }}
                >
                  + Add Option
                </Button>
              </Box>

              <RadioGroup
                value={editedAnswer.correct_answer}
                onChange={(e) =>
                  setEditedAnswer({
                    ...editedAnswer,
                    correct_answer: parseInt(e.target.value),
                  })
                }
              >
                {editedOptions.map((option, optIndex) => (
                  <Box
                    key={optIndex}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      mb: 1,
                    }}
                  >
                    <FormControlLabel
                      value={optIndex}
                      control={<Radio />}
                      label=""
                      sx={{
                        margin: 0,
                        '& .MuiFormControlLabel-label': {
                          display: 'none',
                        },
                      }}
                    />
                    <TextField
                      fullWidth
                      value={option}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const newOptions = [...editedOptions];
                        newOptions[optIndex] = e.target.value;
                        setEditedOptions(newOptions);
                      }}
                      variant="outlined"
                      size="small"
                      placeholder={`Option ${String.fromCharCode(
                        65 + optIndex
                      )}`}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          backgroundColor:
                            editedAnswer.correct_answer === optIndex
                              ? 'primary.light'
                              : 'inherit',
                          '& fieldset': {
                            borderColor:
                              editedAnswer.correct_answer === optIndex
                                ? 'primary.main'
                                : 'inherit',
                            borderWidth:
                              editedAnswer.correct_answer === optIndex ? 2 : 1,
                          },
                        },
                      }}
                    />
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      onClick={() => {
                        const newOptions = editedOptions.filter(
                          (_, index) => index !== optIndex
                        );
                        setEditedOptions(newOptions);
                        // If we removed the correct answer option, reset to first option
                        const currentCorrectAnswer =
                          typeof editedAnswer.correct_answer === 'number'
                            ? editedAnswer.correct_answer
                            : 0;

                        if (currentCorrectAnswer === optIndex) {
                          setEditedAnswer({
                            ...editedAnswer,
                            correct_answer: 0,
                          });
                        } else if (currentCorrectAnswer > optIndex) {
                          // Adjust correct answer index if we removed an option before it
                          setEditedAnswer({
                            ...editedAnswer,
                            correct_answer: currentCorrectAnswer - 1,
                          });
                        }
                      }}
                      disabled={editedOptions.length <= 2}
                      sx={{ minWidth: 'auto', px: 1 }}
                    >
                      ×
                    </Button>
                  </Box>
                ))}
              </RadioGroup>
            </Box>
          ) : (
            // View mode - just display options
            question.options.map((option, optIndex) => (
              <Typography key={optIndex} variant="body2" sx={{ mb: 1, ml: 2 }}>
                {String.fromCharCode(65 + optIndex)}. {option}
              </Typography>
            ))
          )}
        </Box>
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
        // Editable Explanation Section
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Edit Explanation
          </Typography>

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
      {take && selectedAnswer !== null && (
        <Box
          sx={{
            mt: 3,
            p: 3,
            bgcolor: 'info.light',
            borderRadius: 2,
          }}
        >
          <Typography variant="subtitle2" gutterBottom color="info.dark">
            Your Answer:
          </Typography>
          <Typography variant="body2">
            {String.fromCharCode(65 + selectedAnswer)}.{' '}
            {question.options?.[selectedAnswer]}
          </Typography>
        </Box>
      )}
    </Card>
  );
};

export default MultipleChoiceQuestion;

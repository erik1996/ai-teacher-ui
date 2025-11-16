import {
  Box,
  Button,
  Card,
  Chip,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import React, { useState } from 'react';
import { QuestionProps } from '../../types/question';

const SentenceOrderingQuestion: React.FC<QuestionProps> = ({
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
  const [orderedWords, setOrderedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>(
    question.scrambled_words || []
  );
  const [editedQuestion, setEditedQuestion] = useState(question.question);
  const [editedWords, setEditedWords] = useState(
    question.scrambled_words || []
  );
  const [editedAnswer, setEditedAnswer] = useState({
    correct_answer: answer?.correct_answer || [],
    explanation: answer?.explanation || '',
  });

  // Notify parent of data changes
  React.useEffect(() => {
    if (onDataChange && editable) {
      onDataChange({
        id: question.id,
        question: editedQuestion,
        scrambled_words: editedWords,
        correct_answer: editedAnswer.correct_answer,
        explanation: editedAnswer.explanation,
      });
    }
  }, [
    editedQuestion,
    editedWords,
    editedAnswer.correct_answer,
    editedAnswer.explanation,
    onDataChange,
    editable,
    question.id,
  ]);

  const handleWordClick = (word: string, fromAvailable: boolean) => {
    if (take) {
      if (fromAvailable) {
        // Move from available to ordered
        setAvailableWords((prev) => prev.filter((w) => w !== word));
        setOrderedWords((prev) => [...prev, word]);
      } else {
        // Move from ordered back to available
        setOrderedWords((prev) => prev.filter((w) => w !== word));
        setAvailableWords((prev) => [...prev, word]);
      }
    }
  };

  const resetOrder = () => {
    setAvailableWords(question.scrambled_words || []);
    setOrderedWords([]);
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
          label="Sentence Ordering"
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

      {/* Scrambled Words Section */}
      {question.scrambled_words && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" gutterBottom>
            {take
              ? 'Click words to arrange them in order:'
              : 'Scrambled words:'}
          </Typography>

          {take ? (
            // Interactive mode - drag and drop functionality
            <Box>
              {/* Available Words */}
              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  Available words:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, ml: 2 }}>
                  {availableWords.map((word, wordIndex) => (
                    <Chip
                      key={wordIndex}
                      label={word}
                      size="small"
                      variant="outlined"
                      onClick={() => handleWordClick(word, true)}
                      sx={{
                        cursor: 'pointer',
                        '&:hover': { bgcolor: 'primary.light' },
                      }}
                    />
                  ))}
                </Box>
              </Box>

              {/* Ordered Words */}
              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  Your sentence order:
                </Typography>
                <Paper
                  sx={{
                    p: 2,
                    minHeight: 60,
                    bgcolor: 'grey.50',
                    border: '2px dashed',
                    borderColor: 'grey.300',
                  }}
                >
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {orderedWords.map((word, wordIndex) => (
                      <Chip
                        key={wordIndex}
                        label={word}
                        size="small"
                        color="primary"
                        onClick={() => handleWordClick(word, false)}
                        sx={{ cursor: 'pointer' }}
                      />
                    ))}
                    {orderedWords.length === 0 && (
                      <Typography variant="body2" color="text.secondary">
                        Click words above to build your sentence
                      </Typography>
                    )}
                  </Box>
                </Paper>
              </Box>

              <Button
                variant="outlined"
                size="small"
                onClick={resetOrder}
                sx={{ mt: 1 }}
              >
                Reset Order
              </Button>
            </Box>
          ) : editable ? (
            // Editable mode - allow editing words
            <Box>
              {editedWords.map((word, wordIndex) => (
                <TextField
                  key={wordIndex}
                  value={word}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    const newWords = [...editedWords];
                    newWords[wordIndex] = e.target.value;
                    setEditedWords(newWords);
                  }}
                  variant="outlined"
                  size="small"
                  sx={{ mb: 1, mr: 1, width: 'auto' }}
                  label={`Word ${wordIndex + 1}`}
                />
              ))}
              <Button
                variant="outlined"
                size="small"
                onClick={() => setEditedWords([...editedWords, ''])}
                sx={{ mt: 1 }}
              >
                Add Word
              </Button>
            </Box>
          ) : (
            // View mode - just display words
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, ml: 2 }}>
              {question.scrambled_words.map((word, wordIndex) => (
                <Chip
                  key={wordIndex}
                  label={word}
                  size="small"
                  variant="outlined"
                />
              ))}
            </Box>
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
        // Editable Answer Section
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Edit Answer
          </Typography>

          {/* Correct Answer Input */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" gutterBottom>
              Correct Answer (comma-separated words):
            </Typography>
            <TextField
              fullWidth
              value={
                Array.isArray(editedAnswer.correct_answer)
                  ? editedAnswer.correct_answer.join(', ')
                  : editedAnswer.correct_answer
              }
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEditedAnswer({
                  ...editedAnswer,
                  correct_answer: e.target.value
                    .split(',')
                    .map((word) => word.trim()),
                })
              }
              variant="outlined"
              placeholder="Enter correct word order separated by commas..."
            />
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
      {take && orderedWords.length > 0 && (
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
          <Typography variant="body2">{orderedWords.join(' ')}</Typography>
        </Box>
      )}
    </Card>
  );
};

export default SentenceOrderingQuestion;

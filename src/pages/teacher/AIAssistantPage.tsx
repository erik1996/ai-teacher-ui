import {
  Assignment,
  AttachFile,
  AutoAwesome,
  Edit,
  EmojiEmotions,
  Mic,
  Quiz,
  Save,
  School,
  Send,
  Share,
} from '@mui/icons-material';
import {
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Fade,
  Grow,
  IconButton,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';

interface ChatMessage {
  id: string;
  type: 'user' | 'owl' | 'system';
  content: string;
  timestamp: Date;
  suggestions?: string[];
  generatedContent?: {
    type: 'quiz' | 'assignment' | 'homework';
    title: string;
    content: any;
  };
}

const AIAssistantPage: React.FC = () => {
  const theme = useTheme();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'owl',
      content:
        "Hello! I'm your AI teaching assistant 🦉 I'm here to help you create amazing educational content. What would you like to create today?",
      timestamp: new Date(),
      suggestions: ['Quiz', 'Assignment', 'Homework'],
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentTopic, setCurrentTopic] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [generatedContent, setGeneratedContent] = useState<any>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickActions = [
    {
      label: 'Quiz',
      icon: <Quiz />,
      color: 'primary',
      description: 'Create interactive quizzes',
    },
    {
      label: 'Assignment',
      icon: <Assignment />,
      color: 'secondary',
      description: 'Generate assignments',
    },
    {
      label: 'Homework',
      icon: <School />,
      color: 'warning',
      description: 'Create practice problems',
    },
  ];

  const examplePrompts = [
    'Create a 10-question quiz on quadratic equations',
    'Generate homework on chemical bonding',
    'Make an assignment about World War II',
    'Create a grammar quiz for intermediate level',
    'Generate math problems on fractions',
  ];

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const owlResponse = generateOwlResponse(inputValue);
      setMessages((prev) => [...prev, owlResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateOwlResponse = (userInput: string): ChatMessage => {
    const input = userInput.toLowerCase();

    if (input.includes('quiz')) {
      return {
        id: Date.now().toString(),
        type: 'owl',
        content:
          "Great! I'll help you create a quiz. What subject or topic should the quiz cover? And how many questions would you like?",
        timestamp: new Date(),
        suggestions: [
          'Mathematics',
          'Science',
          'History',
          'English',
          '5 questions',
          '10 questions',
          '15 questions',
        ],
      };
    } else if (input.includes('assignment')) {
      return {
        id: Date.now().toString(),
        type: 'owl',
        content:
          "Perfect! Let's create an assignment. What's the topic or subject? What type of assignment are you thinking - essay, problem-solving, or research?",
        timestamp: new Date(),
        suggestions: [
          'Essay Assignment',
          'Problem Solving',
          'Research Project',
          'Creative Writing',
        ],
      };
    } else if (input.includes('homework')) {
      return {
        id: Date.now().toString(),
        type: 'owl',
        content:
          "I'd love to help create homework! What subject is this for? Should it be practice problems, reading assignments, or mixed exercises?",
        timestamp: new Date(),
        suggestions: [
          'Math Problems',
          'Reading Assignment',
          'Mixed Exercises',
          'Review Questions',
        ],
      };
    } else if (input.includes('quadratic') || input.includes('math')) {
      const content = generateMathQuiz();
      return {
        id: Date.now().toString(),
        type: 'owl',
        content:
          "I've created a quadratic equations quiz for you! Here's what I generated:",
        timestamp: new Date(),
        generatedContent: content,
      };
    } else {
      return {
        id: Date.now().toString(),
        type: 'owl',
        content:
          "I understand! Let me help you with that. Could you be more specific about what type of content you'd like to create?",
        timestamp: new Date(),
        suggestions: ['Quiz', 'Assignment', 'Homework', 'Tell me more'],
      };
    }
  };

  const generateMathQuiz = () => {
    return {
      type: 'quiz',
      title: 'Quadratic Equations Quiz',
      content: {
        questions: [
          {
            question: 'Solve for x: x² + 5x + 6 = 0',
            options: ['x = -2, -3', 'x = 2, 3', 'x = -1, -6', 'x = 1, 6'],
            correct: 0,
          },
          {
            question: 'What is the discriminant of 2x² - 4x + 2 = 0?',
            options: ['0', '4', '8', '-4'],
            correct: 0,
          },
          {
            question: 'Which method is best for solving x² - 7x + 12 = 0?',
            options: [
              'Factoring',
              'Quadratic Formula',
              'Completing the Square',
              'All methods work',
            ],
            correct: 3,
          },
        ],
        duration: 15,
        points: 30,
      },
    };
  };

  const handleQuickAction = (action: string) => {
    setSelectedType(action);
    const message = `I want to create a ${action.toLowerCase()}`;
    setInputValue(message);
    handleSendMessage();
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    handleSendMessage();
  };

  const GeneratedContentPreview = ({ content }: { content: any }) => (
    <Box
      sx={{
        border: '1px solid',
        borderColor: 'primary.main',
        borderRadius: 2,
        overflow: 'hidden',
        bgcolor: 'rgba(218, 165, 32, 0.05)',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          p: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <AutoAwesome />
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
          {content.title}
        </Typography>
      </Box>

      {/* Content */}
      <Box sx={{ p: 2 }}>
        <Box sx={{ mb: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Chip
            label={`${content.content.questions.length} Questions`}
            size="small"
            color="primary"
            variant="outlined"
          />
          <Chip
            label={`${content.content.duration} min`}
            size="small"
            color="primary"
            variant="outlined"
          />
          <Chip
            label={`${content.content.points} points`}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Box>

        {/* Sample Questions */}
        <Box sx={{ mb: 2 }}>
          {content.content.questions
            .slice(0, 2)
            .map((q: any, index: number) => (
              <Box
                key={index}
                sx={{
                  p: 1.5,
                  mb: 1,
                  bgcolor: 'background.paper',
                  borderRadius: 1,
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  {index + 1}. {q.question}
                </Typography>
                <Stack direction="row" spacing={0.5} flexWrap="wrap">
                  {q.options
                    .slice(0, 2)
                    .map((option: string, optIndex: number) => (
                      <Chip
                        key={optIndex}
                        label={option}
                        variant={optIndex === q.correct ? 'filled' : 'outlined'}
                        color={optIndex === q.correct ? 'success' : 'default'}
                        size="small"
                        sx={{ fontSize: '0.7rem' }}
                      />
                    ))}
                  {q.options.length > 2 && (
                    <Typography variant="caption" color="text.secondary">
                      +{q.options.length - 2} more
                    </Typography>
                  )}
                </Stack>
              </Box>
            ))}
          {content.content.questions.length > 2 && (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ textAlign: 'center', display: 'block', mt: 1 }}
            >
              +{content.content.questions.length - 2} more questions...
            </Typography>
          )}
        </Box>

        {/* Action Buttons */}
        <Stack direction="row" spacing={1} flexWrap="wrap">
          <Button
            variant="contained"
            size="small"
            startIcon={<Edit />}
            onClick={() => setPreviewOpen(true)}
            sx={{ borderRadius: 2 }}
          >
            Edit
          </Button>
          <Button
            variant="outlined"
            size="small"
            startIcon={<Save />}
            sx={{ borderRadius: 2 }}
          >
            Save
          </Button>
          <Button
            variant="outlined"
            size="small"
            startIcon={<Share />}
            sx={{ borderRadius: 2 }}
          >
            Assign
          </Button>
        </Stack>
      </Box>
    </Box>
  );

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
        position: 'relative',
      }}
    >
      {/* Chat Messages Area */}
      <Box
        sx={{
          flex: 1,
          overflow: 'auto',
          px: { xs: 1, sm: 2 },
          py: 2,
          background: `linear-gradient(to bottom, 
            rgba(218, 165, 32, 0.02) 0%, 
            rgba(26, 22, 17, 1) 20%
          )`,
        }}
      >
        {/* Welcome Message with Quick Actions */}
        {messages.length === 1 && (
          <Fade in timeout={1000}>
            <Box sx={{ mb: 4, textAlign: 'center' }}>
              <Avatar
                sx={{
                  bgcolor: 'primary.main',
                  width: 80,
                  height: 80,
                  fontSize: '2.5rem',
                  mx: 'auto',
                  mb: 2,
                  animation: 'owl-float 6s ease-in-out infinite',
                }}
              >
                🦉
              </Avatar>
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                Welcome to Owl Assistant!
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                I'm here to help you create amazing educational content
              </Typography>

              {/* Quick Action Bubbles */}
              <Stack
                direction="row"
                spacing={2}
                justifyContent="center"
                sx={{ mb: 2 }}
              >
                {quickActions.map((action, index) => (
                  <Grow in timeout={1000 + index * 200} key={action.label}>
                    <Button
                      variant="outlined"
                      onClick={() => handleQuickAction(action.label)}
                      sx={{
                        borderRadius: 3,
                        px: 3,
                        py: 1.5,
                        borderColor: `${action.color}.main`,
                        color: `${action.color}.main`,
                        '&:hover': {
                          backgroundColor: `${action.color}.main`,
                          color: `${action.color}.contrastText`,
                          transform: 'scale(1.05)',
                        },
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    >
                      {action.icon}
                      <Typography sx={{ ml: 1, fontWeight: 600 }}>
                        {action.label}
                      </Typography>
                    </Button>
                  </Grow>
                ))}
              </Stack>
            </Box>
          </Fade>
        )}

        <Stack spacing={2}>
          {messages.map((message, index) => (
            <Fade in timeout={300} key={message.id}>
              <Box>
                {/* Message Container */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent:
                      message.type === 'user' ? 'flex-end' : 'flex-start',
                    mb: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'flex-end',
                      gap: 1,
                      maxWidth: { xs: '85%', sm: '75%' },
                      flexDirection:
                        message.type === 'user' ? 'row-reverse' : 'row',
                    }}
                  >
                    {/* Avatar */}
                    {message.type === 'owl' && (
                      <Avatar
                        sx={{
                          bgcolor: 'primary.main',
                          width: 32,
                          height: 32,
                          fontSize: '1rem',
                          mb: 0.5,
                        }}
                      >
                        🦉
                      </Avatar>
                    )}

                    {/* Message Bubble */}
                    <Box
                      sx={{
                        bgcolor:
                          message.type === 'user'
                            ? 'primary.main'
                            : 'background.paper',
                        color:
                          message.type === 'user'
                            ? 'primary.contrastText'
                            : 'text.primary',
                        borderRadius: 2.5,
                        px: 2,
                        py: 1.5,
                        position: 'relative',
                        boxShadow:
                          message.type === 'user'
                            ? '0 2px 8px rgba(218, 165, 32, 0.3)'
                            : '0 2px 8px rgba(0, 0, 0, 0.1)',
                        '&::before':
                          message.type === 'owl'
                            ? {
                                content: '""',
                                position: 'absolute',
                                left: -8,
                                bottom: 8,
                                width: 0,
                                height: 0,
                                borderStyle: 'solid',
                                borderWidth: '0 8px 8px 0',
                                borderColor: `transparent ${theme.palette.background.paper} transparent transparent`,
                              }
                            : message.type === 'user'
                            ? {
                                content: '""',
                                position: 'absolute',
                                right: -8,
                                bottom: 8,
                                width: 0,
                                height: 0,
                                borderStyle: 'solid',
                                borderWidth: '0 0 8px 8px',
                                borderColor: `transparent transparent ${theme.palette.primary.main} transparent`,
                              }
                            : {},
                      }}
                    >
                      <Typography variant="body1" sx={{ lineHeight: 1.4 }}>
                        {message.content}
                      </Typography>

                      {/* Timestamp */}
                      <Typography
                        variant="caption"
                        sx={{
                          display: 'block',
                          mt: 0.5,
                          opacity: 0.7,
                          fontSize: '0.75rem',
                          textAlign: message.type === 'user' ? 'right' : 'left',
                        }}
                      >
                        {message.timestamp.toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </Typography>

                      {/* Generated Content */}
                      {message.generatedContent && (
                        <Box sx={{ mt: 2 }}>
                          <GeneratedContentPreview
                            content={message.generatedContent}
                          />
                        </Box>
                      )}

                      {/* Quick Reply Suggestions */}
                      {message.suggestions && (
                        <Box sx={{ mt: 2 }}>
                          <Stack direction="row" spacing={1} flexWrap="wrap">
                            {message.suggestions.map((suggestion, index) => (
                              <Chip
                                key={index}
                                label={suggestion}
                                onClick={() =>
                                  handleSuggestionClick(suggestion)
                                }
                                size="small"
                                sx={{
                                  cursor: 'pointer',
                                  mb: 0.5,
                                  bgcolor:
                                    message.type === 'user'
                                      ? 'rgba(255,255,255,0.1)'
                                      : 'primary.main',
                                  color:
                                    message.type === 'user'
                                      ? 'primary.contrastText'
                                      : 'primary.contrastText',
                                  '&:hover': {
                                    bgcolor:
                                      message.type === 'user'
                                        ? 'rgba(255,255,255,0.2)'
                                        : 'primary.dark',
                                  },
                                }}
                              />
                            ))}
                          </Stack>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Fade>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <Fade in>
              <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1 }}>
                <Avatar
                  sx={{
                    bgcolor: 'primary.main',
                    width: 32,
                    height: 32,
                    fontSize: '1rem',
                    mb: 0.5,
                  }}
                >
                  🦉
                </Avatar>
                <Box
                  sx={{
                    bgcolor: 'background.paper',
                    borderRadius: 2.5,
                    px: 2,
                    py: 1.5,
                    position: 'relative',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      left: -8,
                      bottom: 8,
                      width: 0,
                      height: 0,
                      borderStyle: 'solid',
                      borderWidth: '0 8px 8px 0',
                      borderColor: `transparent ${theme.palette.background.paper} transparent transparent`,
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      Owl is thinking
                    </Typography>
                    <Box
                      sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}
                    >
                      {[0, 0.2, 0.4].map((delay, index) => (
                        <Box
                          key={index}
                          sx={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            bgcolor: 'primary.main',
                            animation: `pulse 1.5s infinite ${delay}s`,
                          }}
                        />
                      ))}
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Fade>
          )}
          <div ref={messagesEndRef} />
        </Stack>
      </Box>

      {/* Native Chat Input */}
      <Box
        sx={{
          p: { xs: 1.5, sm: 2 },
          borderTop: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        {/* Example Prompts - Only show when no conversation */}
        {messages.length === 1 && (
          <Box sx={{ mb: 2 }}>
            <Stack
              direction="row"
              spacing={1}
              sx={{
                overflowX: 'auto',
                pb: 1,
                '&::-webkit-scrollbar': { display: 'none' },
                scrollbarWidth: 'none',
              }}
            >
              {examplePrompts.slice(0, 3).map((prompt, index) => (
                <Chip
                  key={index}
                  label={prompt}
                  onClick={() => setInputValue(prompt)}
                  size="small"
                  sx={{
                    cursor: 'pointer',
                    minWidth: 'max-content',
                    bgcolor: 'rgba(218, 165, 32, 0.1)',
                    color: 'primary.main',
                    '&:hover': {
                      bgcolor: 'rgba(218, 165, 32, 0.2)',
                    },
                  }}
                />
              ))}
            </Stack>
          </Box>
        )}

        {/* Input Container */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 1,
            bgcolor: 'rgba(218, 165, 32, 0.05)',
            borderRadius: 3,
            p: 1,
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          {/* Attachment Button */}
          <IconButton
            size="small"
            sx={{ color: 'text.secondary', alignSelf: 'flex-end', mb: 0.5 }}
          >
            <AttachFile fontSize="small" />
          </IconButton>

          {/* Text Input */}
          <TextField
            fullWidth
            multiline
            maxRows={4}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Message Owl..."
            variant="standard"
            InputProps={{
              disableUnderline: true,
              sx: {
                fontSize: '1rem',
                '& .MuiInputBase-input': {
                  py: 1,
                  px: 1,
                },
              },
            }}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            disabled={isTyping}
          />

          {/* Emoji Button */}
          <IconButton
            size="small"
            sx={{ color: 'text.secondary', alignSelf: 'flex-end', mb: 0.5 }}
          >
            <EmojiEmotions fontSize="small" />
          </IconButton>

          {/* Send/Voice Button */}
          <IconButton
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            sx={{
              bgcolor: inputValue.trim() ? 'primary.main' : 'action.disabled',
              color: inputValue.trim()
                ? 'primary.contrastText'
                : 'text.disabled',
              width: 40,
              height: 40,
              '&:hover': {
                bgcolor: inputValue.trim() ? 'primary.dark' : 'action.disabled',
              },
              '&:disabled': {
                bgcolor: 'action.disabled',
                color: 'text.disabled',
              },
              transition: 'all 0.2s ease',
            }}
          >
            {inputValue.trim() ? (
              <Send fontSize="small" />
            ) : (
              <Mic fontSize="small" />
            )}
          </IconButton>
        </Box>
      </Box>

      {/* Preview Dialog */}
      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            bgcolor: 'background.paper',
          },
        }}
      >
        <DialogTitle sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
          Edit Generated Content
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <Typography>Content editor coming soon...</Typography>
        </DialogContent>
        <DialogActions
          sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}
        >
          <Button
            onClick={() => setPreviewOpen(false)}
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button variant="contained" sx={{ borderRadius: 2 }}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AIAssistantPage;

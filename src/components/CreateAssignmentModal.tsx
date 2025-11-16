import { Close, Delete, Upload } from '@mui/icons-material';
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { api } from '../api/api';

interface Category {
  name: string;
  focusAreas: string[];
  questionsCount: number;
  complexity: number;
}

interface CategoryConfig {
  enabled: boolean;
  focusAreas: string[];
  complexity: number;
  questionsCount: number;
}

interface AssignmentData {
  name: string;
  cefrLevel: string;
  categories: {
    grammar: CategoryConfig;
    vocabulary: CategoryConfig;
  };
  instructions: string;
  files: string[];
}

interface GenerateCategory {
  name: string;
  focusAreas: string[];
  questionsCount: number;
  complexity: number;
}

interface GenerateRequestData {
  name: string;
  cefrLevel: string;
  categories: GenerateCategory[];
  instructions: string;
}

interface CreateAssignmentModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (assignment: AssignmentData) => void;
}

const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const CATEGORY_TYPES = ['grammar', 'vocabulary'];

interface FocusArea {
  id: number;
  name: string;
  category: string;
  description: string;
  cefr_levels: string[];
  is_active: boolean;
}

interface CefrConfig {
  cefr_level: string;
  default_complexity: {
    grammar: number;
    vocabulary: number;
  };
}

const CreateAssignmentModal: React.FC<CreateAssignmentModalProps> = ({
  open,
  onClose,
  onSubmit,
}) => {
  const [formData, setFormData] = useState<AssignmentData>({
    name: '',
    cefrLevel: 'A1',
    categories: {
      grammar: {
        enabled: false,
        focusAreas: [],
        complexity: 1,
        questionsCount: 5,
      },
      vocabulary: {
        enabled: false,
        focusAreas: [],
        complexity: 1,
        questionsCount: 5,
      },
    },
    instructions: '',
    files: [],
  });

  const [newFile, setNewFile] = useState('');
  const [focusAreas, setFocusAreas] = useState<{ [key: string]: FocusArea[] }>(
    {}
  );
  const [cefrConfigs, setCefrConfigs] = useState<CefrConfig[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState<{
    [key: string]: string;
  }>({});

  // Fetch config data when modal opens
  useEffect(() => {
    if (open) {
      fetchConfigData();
    }
  }, [open]);

  const fetchConfigData = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await api.assignment.config();
      setFocusAreas(response.data.focusAreas);
      setCefrConfigs(response.data.cefrConfigs);
    } catch (error: any) {
      console.error('Failed to fetch config:', error);
      setError('Failed to load assignment configuration. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof AssignmentData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear validation error for this field
    if (validationErrors[field]) {
      setValidationErrors((prev) => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const handleCategoryToggle = (category: 'grammar' | 'vocabulary') => {
    setFormData((prev) => {
      const isEnabled = prev.categories[category].enabled;
      const defaultComplexity = getDefaultComplexity(category);

      return {
        ...prev,
        categories: {
          ...prev.categories,
          [category]: {
            enabled: !isEnabled,
            focusAreas: !isEnabled ? [] : prev.categories[category].focusAreas,
            complexity: !isEnabled
              ? defaultComplexity
              : prev.categories[category].complexity,
          },
        },
      };
    });
  };

  const handleFocusAreasChange = (
    category: 'grammar' | 'vocabulary',
    focusAreas: string[]
  ) => {
    setFormData((prev) => ({
      ...prev,
      categories: {
        ...prev.categories,
        [category]: {
          ...prev.categories[category],
          focusAreas,
        },
      },
    }));
  };

  const handleComplexityChange = (
    category: 'grammar' | 'vocabulary',
    complexity: number
  ) => {
    setFormData((prev) => ({
      ...prev,
      categories: {
        ...prev.categories,
        [category]: {
          ...prev.categories[category],
          complexity,
        },
      },
    }));
  };

  const handleQuestionsCountChange = (
    category: 'grammar' | 'vocabulary',
    questionsCount: number
  ) => {
    setFormData((prev) => ({
      ...prev,
      categories: {
        ...prev.categories,
        [category]: {
          ...prev.categories[category],
          questionsCount,
        },
      },
    }));
  };

  const getDefaultComplexity = (category: string) => {
    const cefrConfig = cefrConfigs.find(
      (config) => config.cefr_level === formData.cefrLevel
    );
    if (cefrConfig) {
      return (
        cefrConfig.default_complexity[
          category as keyof typeof cefrConfig.default_complexity
        ] || 1
      );
    }
    return 1;
  };

  const addFile = () => {
    if (newFile.trim()) {
      setFormData((prev) => ({
        ...prev,
        files: [...prev.files, newFile.trim()],
      }));
      setNewFile('');
    }
  };

  const removeFile = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index),
    }));
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      errors.name = 'Assignment name is required';
    }

    const hasEnabledCategory =
      formData.categories.grammar.enabled ||
      formData.categories.vocabulary.enabled;
    if (!hasEnabledCategory) {
      errors.categories = 'Please enable at least one category';
    }

    const hasFocusAreas =
      (formData.categories.grammar.enabled &&
        formData.categories.grammar.focusAreas.length > 0) ||
      (formData.categories.vocabulary.enabled &&
        formData.categories.vocabulary.focusAreas.length > 0);
    if (hasEnabledCategory && !hasFocusAreas) {
      errors.focusAreas =
        'Please select at least one focus area for enabled categories';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (validateForm()) {
      try {
        setIsLoading(true);

        // Transform form data to API format
        const generateData: GenerateRequestData = {
          name: formData.name,
          cefrLevel: formData.cefrLevel,
          categories: Object.entries(formData.categories)
            .filter(([_, config]) => config.enabled)
            .map(([name, config]) => ({
              name,
              focusAreas: config.focusAreas,
              questionsCount: config.questionsCount,
              complexity: config.complexity,
            })),
          instructions: formData.instructions,
        };

        // Call the generate API
        const response = await api.assignment.generate(generateData);

        // Handle success
        onSubmit(formData);
        onClose();

        // Reset form
        setFormData({
          name: '',
          cefrLevel: 'A1',
          categories: {
            grammar: {
              enabled: false,
              focusAreas: [],
              complexity: 1,
              questionsCount: 5,
            },
            vocabulary: {
              enabled: false,
              focusAreas: [],
              complexity: 1,
              questionsCount: 5,
            },
          },
          instructions: '',
          files: [],
        });
        setValidationErrors({});

        console.log('Assignment generated successfully:', response);
      } catch (error: any) {
        console.error('Failed to generate assignment:', error);
        setError('Failed to generate assignment. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      fullScreen={window.innerWidth < 768}
      sx={{
        '& .MuiDialog-paper': {
          minHeight: window.innerWidth < 768 ? '100vh' : 'auto',
          maxHeight: window.innerWidth < 768 ? '100vh' : '90vh',
        },
      }}
    >
      <DialogTitle>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1,
          }}
        >
          <Typography variant="h6" component="div">
            Create New Assignment
          </Typography>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        {error && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="error">
              {error}
            </Typography>
          </Box>
        )}

        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <Typography variant="body2" color="text.secondary">
              Loading assignment configuration...
            </Typography>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Basic Information Section */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 2,
                alignItems: 'start',
              }}
            >
              {/* Assignment Name */}
              <TextField
                fullWidth
                label="Assignment Name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="e.g., English Grammar Practice"
                required
                error={!!validationErrors.name}
                helperText={validationErrors.name}
                sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}
              />

              {/* CEFR Level */}
              <FormControl fullWidth>
                <InputLabel>CEFR Level</InputLabel>
                <Select
                  value={formData.cefrLevel}
                  onChange={(e) =>
                    handleInputChange('cefrLevel', e.target.value)
                  }
                  label="CEFR Level"
                >
                  {CEFR_LEVELS.map((level) => (
                    <MenuItem key={level} value={level}>
                      {level}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            {/* Assignment Configuration */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Assignment Configuration
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Configure what your assignment will focus on
              </Typography>
              {validationErrors.categories && (
                <Typography
                  variant="caption"
                  color="error"
                  sx={{ mb: 1, display: 'block' }}
                >
                  {validationErrors.categories}
                </Typography>
              )}

              {/* Grammar Section */}
              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    p: 3,
                    border: '2px solid',
                    borderColor: formData.categories.grammar.enabled
                      ? 'primary.main'
                      : 'divider',
                    borderRadius: 2,
                    backgroundColor: formData.categories.grammar.enabled
                      ? 'primary.50'
                      : 'background.paper',
                    transition: 'all 0.2s ease-in-out',
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      mb: 2,
                    }}
                  >
                    <Checkbox
                      checked={formData.categories.grammar.enabled}
                      onChange={() => handleCategoryToggle('grammar')}
                      color="primary"
                      size="large"
                    />
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        Grammar
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Focus on grammar rules, sentence structure, and language
                        mechanics
                      </Typography>
                    </Box>
                  </Box>

                  {formData.categories.grammar.enabled && (
                    <Box sx={{ mt: 3 }}>
                      <Box
                        sx={{
                          display: 'grid',
                          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' },
                          gap: 2,
                          mb: 2,
                        }}
                      >
                        <FormControl fullWidth>
                          <InputLabel>Focus Areas</InputLabel>
                          <Select
                            multiple
                            value={formData.categories.grammar.focusAreas}
                            onChange={(e) =>
                              handleFocusAreasChange(
                                'grammar',
                                e.target.value as string[]
                              )
                            }
                            input={<OutlinedInput label="Focus Areas" />}
                            renderValue={(selected) => (
                              <Box
                                sx={{
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  gap: 0.5,
                                }}
                              >
                                {selected.map((value) => (
                                  <Chip
                                    key={value}
                                    label={value}
                                    size="small"
                                  />
                                ))}
                              </Box>
                            )}
                          >
                            {focusAreas.grammar?.map((focusArea) => (
                              <MenuItem
                                key={focusArea.id}
                                value={focusArea.name}
                              >
                                <Checkbox
                                  checked={formData.categories.grammar.focusAreas.includes(
                                    focusArea.name
                                  )}
                                />
                                <Box>
                                  <Typography variant="body2">
                                    {focusArea.name}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {focusArea.description}
                                  </Typography>
                                </Box>
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>

                        <TextField
                          fullWidth
                          label="Questions Count"
                          type="number"
                          value={formData.categories.grammar.questionsCount}
                          onChange={(e) =>
                            handleQuestionsCountChange(
                              'grammar',
                              parseInt(e.target.value) || 1
                            )
                          }
                          inputProps={{ min: 1, max: 50 }}
                        />

                        <FormControl fullWidth>
                          <InputLabel>Complexity</InputLabel>
                          <Select
                            value={formData.categories.grammar.complexity}
                            onChange={(e) =>
                              handleComplexityChange(
                                'grammar',
                                e.target.value as number
                              )
                            }
                            label="Complexity"
                          >
                            {Array.from({ length: 10 }, (_, i) => i + 1).map(
                              (level) => (
                                <MenuItem key={level} value={level}>
                                  {level}/10{' '}
                                  {level === getDefaultComplexity('grammar')
                                    ? '(Default)'
                                    : ''}
                                </MenuItem>
                              )
                            )}
                          </Select>
                        </FormControl>
                      </Box>
                    </Box>
                  )}
                </Box>
              </Box>

              {/* Vocabulary Section */}
              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    p: 3,
                    border: '2px solid',
                    borderColor: formData.categories.vocabulary.enabled
                      ? 'primary.main'
                      : 'divider',
                    borderRadius: 2,
                    backgroundColor: formData.categories.vocabulary.enabled
                      ? 'primary.50'
                      : 'background.paper',
                    transition: 'all 0.2s ease-in-out',
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      mb: 2,
                    }}
                  >
                    <Checkbox
                      checked={formData.categories.vocabulary.enabled}
                      onChange={() => handleCategoryToggle('vocabulary')}
                      color="primary"
                      size="large"
                    />
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        Vocabulary
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Focus on vocabulary building, word usage, and language
                        expansion
                      </Typography>
                    </Box>
                  </Box>

                  {formData.categories.vocabulary.enabled && (
                    <Box sx={{ mt: 3 }}>
                      <Box
                        sx={{
                          display: 'grid',
                          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' },
                          gap: 2,
                          mb: 2,
                        }}
                      >
                        <FormControl fullWidth>
                          <InputLabel>Focus Areas</InputLabel>
                          <Select
                            multiple
                            value={formData.categories.vocabulary.focusAreas}
                            onChange={(e) =>
                              handleFocusAreasChange(
                                'vocabulary',
                                e.target.value as string[]
                              )
                            }
                            input={<OutlinedInput label="Focus Areas" />}
                            renderValue={(selected) => (
                              <Box
                                sx={{
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  gap: 0.5,
                                }}
                              >
                                {selected.map((value) => (
                                  <Chip
                                    key={value}
                                    label={value}
                                    size="small"
                                  />
                                ))}
                              </Box>
                            )}
                          >
                            {focusAreas.vocabulary?.map((focusArea) => (
                              <MenuItem
                                key={focusArea.id}
                                value={focusArea.name}
                              >
                                <Checkbox
                                  checked={formData.categories.vocabulary.focusAreas.includes(
                                    focusArea.name
                                  )}
                                />
                                <Box>
                                  <Typography variant="body2">
                                    {focusArea.name}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {focusArea.description}
                                  </Typography>
                                </Box>
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>

                        <TextField
                          fullWidth
                          label="Questions Count"
                          type="number"
                          value={formData.categories.vocabulary.questionsCount}
                          onChange={(e) =>
                            handleQuestionsCountChange(
                              'vocabulary',
                              parseInt(e.target.value) || 1
                            )
                          }
                          inputProps={{ min: 1, max: 50 }}
                        />

                        <FormControl fullWidth>
                          <InputLabel>Complexity</InputLabel>
                          <Select
                            value={formData.categories.vocabulary.complexity}
                            onChange={(e) =>
                              handleComplexityChange(
                                'vocabulary',
                                e.target.value as number
                              )
                            }
                            label="Complexity"
                          >
                            {Array.from({ length: 10 }, (_, i) => i + 1).map(
                              (level) => (
                                <MenuItem key={level} value={level}>
                                  {level}/10{' '}
                                  {level === getDefaultComplexity('vocabulary')
                                    ? '(Default)'
                                    : ''}
                                </MenuItem>
                              )
                            )}
                          </Select>
                        </FormControl>
                      </Box>
                    </Box>
                  )}
                </Box>
              </Box>

              {validationErrors.focusAreas && (
                <Typography
                  variant="caption"
                  color="error"
                  sx={{ mb: 2, display: 'block' }}
                >
                  {validationErrors.focusAreas}
                </Typography>
              )}
            </Box>

            {/* Instructions */}
            <TextField
              fullWidth
              label="Instructions"
              value={formData.instructions}
              onChange={(e) =>
                handleInputChange('instructions', e.target.value)
              }
              placeholder="Create questions that test students understanding of intermediate English grammar and vocabulary. Focus on practical usage."
              multiline
              rows={3}
            />

            {/* Files Section */}
            <Box>
              <Typography variant="h6" gutterBottom>
                Reference Files
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  mb: 2,
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: { xs: 'stretch', sm: 'flex-end' },
                }}
              >
                <TextField
                  fullWidth
                  label="File URL"
                  value={newFile}
                  onChange={(e) => setNewFile(e.target.value)}
                  placeholder="https://example.com/grammar-reference.pdf"
                />
                <Button
                  variant="outlined"
                  onClick={addFile}
                  disabled={!newFile.trim()}
                  startIcon={<Upload />}
                  sx={{
                    minWidth: { xs: 'auto', sm: 120 },
                    height: { xs: 56, sm: 'auto' },
                  }}
                >
                  Add File
                </Button>
              </Box>
              {formData.files.length > 0 && (
                <Box>
                  {formData.files.map((file, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        p: 1,
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 1,
                        mb: 1,
                      }}
                    >
                      <Typography variant="body2" sx={{ flexGrow: 1, mr: 2 }}>
                        {file}
                      </Typography>
                      <IconButton
                        onClick={() => removeFile(index)}
                        color="error"
                        size="small"
                      >
                        <Delete />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          </Box>
        )}
      </DialogContent>

      <DialogActions
        sx={{
          p: 2,
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 1,
        }}
      >
        <Button
          onClick={onClose}
          color="inherit"
          sx={{
            order: { xs: 2, sm: 1 },
            width: { xs: '100%', sm: 'auto' },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={
            !formData.name ||
            (!formData.categories.grammar.enabled &&
              !formData.categories.vocabulary.enabled) ||
            isLoading
          }
          sx={{
            order: { xs: 1, sm: 2 },
            width: { xs: '100%', sm: 'auto' },
          }}
        >
          Create Assignment
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateAssignmentModal;

import { Close } from '@mui/icons-material';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import React, { useState } from 'react';
import { api } from '../api/api';

type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

interface CreateClassModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const CreateClassModal: React.FC<CreateClassModalProps> = ({
  open,
  onClose,
  onSuccess,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    cefr_level: '' as CEFRLevel | '',
    description: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const cefrLevels: { value: CEFRLevel; label: string; color: any }[] = [
    { value: 'A1', label: 'A1 - Beginner', color: 'success' },
    { value: 'A2', label: 'A2 - Elementary', color: 'info' },
    { value: 'B1', label: 'B1 - Intermediate', color: 'warning' },
    { value: 'B2', label: 'B2 - Upper Intermediate', color: 'primary' },
    { value: 'C1', label: 'C1 - Advanced', color: 'secondary' },
    { value: 'C2', label: 'C2 - Proficiency', color: 'error' },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Group name is required';
    } else if (formData.name.length > 255) {
      newErrors.name = 'Group name cannot exceed 255 characters';
    }

    // CEFR Level validation
    if (!formData.cefr_level) {
      newErrors.cefr_level = 'CEFR level is required';
    }

    // Description validation (optional but has max length)
    if (formData.description && formData.description.length > 255) {
      newErrors.description = 'Description cannot exceed 255 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);

      await api.class.createClass({
        name: formData.name.trim(),
        cefr_level: formData.cefr_level as CEFRLevel,
        description: formData.description.trim() || undefined,
      });

      // Reset form and close modal
      setFormData({ name: '', cefr_level: '', description: '' });
      setErrors({});
      onSuccess();
      onClose();
    } catch (error: any) {
      console.error('Failed to create class:', error);
      // Handle API errors
      if (error.response?.data?.message) {
        setErrors({ submit: error.response.data.message });
      } else {
        setErrors({ submit: 'Failed to create class. Please try again.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setFormData({ name: '', cefr_level: '', description: '' });
      setErrors({});
      onClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography variant="h6" component="div">
            Create New Class/Group
          </Typography>
          <IconButton
            onClick={handleClose}
            disabled={isSubmitting}
            sx={{ color: 'text.secondary' }}
          >
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 1 }}>
          {/* Class Name */}
          <TextField
            fullWidth
            label="Class/Group Name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            error={!!errors.name}
            helperText={errors.name}
            placeholder="Enter class or group name"
            disabled={isSubmitting}
            inputProps={{ maxLength: 255 }}
          />

          {/* CEFR Level */}
          <FormControl fullWidth error={!!errors.cefr_level}>
            <InputLabel>CEFR Level</InputLabel>
            <Select
              value={formData.cefr_level}
              onChange={(e) => handleInputChange('cefr_level', e.target.value)}
              label="CEFR Level"
              disabled={isSubmitting}
            >
              {cefrLevels.map((level) => (
                <MenuItem key={level.value} value={level.value}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={level.value}
                      size="small"
                      color={level.color}
                      variant="outlined"
                    />
                    <Typography variant="body2">{level.label}</Typography>
                  </Box>
                </MenuItem>
              ))}
            </Select>
            {errors.cefr_level && (
              <Typography
                variant="caption"
                color="error"
                sx={{ mt: 0.5, ml: 1.75 }}
              >
                {errors.cefr_level}
              </Typography>
            )}
          </FormControl>

          {/* Description */}
          <TextField
            fullWidth
            label="Description (Optional)"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            error={!!errors.description}
            helperText={
              errors.description ||
              `${formData.description.length}/255 characters`
            }
            placeholder="Enter a description for this class/group"
            multiline
            rows={3}
            disabled={isSubmitting}
            inputProps={{ maxLength: 255 }}
          />

          {/* Submit Error */}
          {errors.submit && (
            <Typography variant="body2" color="error" sx={{ mt: 1 }}>
              {errors.submit}
            </Typography>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button
          onClick={handleClose}
          disabled={isSubmitting}
          variant="outlined"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={
            isSubmitting || !formData.name.trim() || !formData.cefr_level
          }
          variant="contained"
          startIcon={isSubmitting ? <CircularProgress size={20} /> : null}
        >
          {isSubmitting ? 'Creating...' : 'Create Class'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateClassModal;

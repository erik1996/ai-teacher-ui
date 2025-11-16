import {
  Add,
  FilterList,
  Group,
  School,
  Visibility,
} from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api/api';
import CreateClassModal from '../../components/CreateClassModal';

type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: number;
  phoneNumber: string;
  passwordHash: string;
  currentHashedRefreshToken: string;
  status: string;
  oneTimeToken: string;
  termsAndConditions: boolean;
  emailNotifications: boolean;
  createdAt: string;
  updatedAt: string;
};

type Class = {
  id: number;
  name: string;
  cefr_level: string;
  is_active: boolean;
  createdBy: User;
  managedBy: User;
  createdAt: string;
  updatedAt: string;
  studentCount: number;
};

const Classes: React.FC = () => {
  const navigate = useNavigate();
  const [classes, setClasses] = useState<Class[]>([]);
  const [totalClasses, setTotalClasses] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Filtering state
  const [filters, setFilters] = useState({
    cefr_level: '',
    is_active: true,
  });
  const [showFilters, setShowFilters] = useState(false);

  const fetchClasses = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const params: any = {
        is_active: filters.is_active,
      };

      if (filters.cefr_level) {
        params.cefr_level = filters.cefr_level;
      }

      const response = await api.class.getClasses(params);
      setClasses(response.data.groups);
      setTotalClasses(response.data.total);
    } catch (error: any) {
      console.error('Failed to fetch classes:', error);
      setError('Failed to load classes. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleCreateClass = () => {
    setIsCreateModalOpen(true);
  };

  const handleCreateSuccess = () => {
    // Refresh the classes list after successful creation
    fetchClasses();
  };

  const handleFilterChange = (field: string, value: any) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplyFilters = () => {
    fetchClasses();
  };

  const handleClearFilters = () => {
    setFilters({
      cefr_level: '',
      is_active: true,
    });
    fetchClasses();
  };

  const handleViewClass = (classId: number) => {
    navigate(`/teacher/classes/${classId}`);
  };

  const getCefrColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'a1':
        return 'success';
      case 'a2':
        return 'info';
      case 'b1':
        return 'warning';
      case 'b2':
        return 'primary';
      case 'c1':
        return 'secondary';
      case 'c2':
        return 'error';
      default:
        return 'default';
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
        <Alert severity="error">{error}</Alert>
        <Button onClick={() => fetchClasses()} sx={{ mt: 2 }}>
          Try Again
        </Button>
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
          <School sx={{ fontSize: 32, color: 'primary.main' }} />
          <Typography variant="h4" component="h1">
            Classes & Groups
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<FilterList />}
            onClick={() => setShowFilters(!showFilters)}
            size="large"
          >
            Filters
          </Button>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleCreateClass}
            size="large"
          >
            Create New Class
          </Button>
        </Box>
      </Box>

      {/* Filter Controls */}
      {showFilters && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Filter Classes
            </Typography>
            <Box
              sx={{
                display: 'flex',
                gap: 2,
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <FormControl sx={{ minWidth: 150 }}>
                <InputLabel>CEFR Level</InputLabel>
                <Select
                  value={filters.cefr_level}
                  onChange={(e) =>
                    handleFilterChange('cefr_level', e.target.value)
                  }
                  label="CEFR Level"
                >
                  <MenuItem value="">All Levels</MenuItem>
                  <MenuItem value="A1">A1 - Beginner</MenuItem>
                  <MenuItem value="A2">A2 - Elementary</MenuItem>
                  <MenuItem value="B1">B1 - Intermediate</MenuItem>
                  <MenuItem value="B2">B2 - Upper Intermediate</MenuItem>
                  <MenuItem value="C1">C1 - Advanced</MenuItem>
                  <MenuItem value="C2">C2 - Proficiency</MenuItem>
                </Select>
              </FormControl>

              <FormControl sx={{ minWidth: 150 }}>
                <InputLabel>Status</InputLabel>
                <Select
                  value={filters.is_active}
                  onChange={(e) =>
                    handleFilterChange('is_active', e.target.value === 'true')
                  }
                  label="Status"
                >
                  <MenuItem value="true">Active</MenuItem>
                  <MenuItem value="false">Inactive</MenuItem>
                </Select>
              </FormControl>

              <Button variant="contained" onClick={handleApplyFilters}>
                Apply Filters
              </Button>
              <Button variant="outlined" onClick={handleClearFilters}>
                Clear Filters
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Classes Grid */}
      {classes.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <Group sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No Classes Found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Create your first class to start managing students and
              assignments.
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleCreateClass}
            >
              Create Your First Class
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)',
            },
            gap: 3,
          }}
        >
          {classes?.map((classItem) => (
            <Card
              key={classItem.id}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
              }}
              onClick={() => handleViewClass(classItem.id)}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                {/* Class Header */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    mb: 2,
                  }}
                >
                  <Typography variant="h6" component="h3" noWrap>
                    {classItem.name}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewClass(classItem.id);
                    }}
                    sx={{ ml: 1 }}
                  >
                    <Visibility />
                  </IconButton>
                </Box>

                {/* CEFR Level */}
                <Box sx={{ mb: 2 }}>
                  <Chip
                    label={classItem.cefr_level}
                    color={getCefrColor(classItem.cefr_level)}
                    size="small"
                  />
                </Box>

                {/* Status */}
                <Box sx={{ mb: 2 }}>
                  <Chip
                    label={classItem.is_active ? 'Active' : 'Inactive'}
                    color={classItem.is_active ? 'success' : 'default'}
                    size="small"
                    variant="outlined"
                  />
                </Box>

                {/* Student Count */}
                <Box sx={{ mb: 2 }}>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    Students
                  </Typography>
                  <Typography
                    variant="h6"
                    color="primary"
                    sx={{ fontWeight: 600 }}
                  >
                    {classItem.studentCount}
                  </Typography>
                </Box>

                {/* Created By */}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mb: 3,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  Created by: {classItem.createdBy.firstName}{' '}
                  {classItem.createdBy.lastName}
                </Typography>

                {/* Managed By */}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mb: 3,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  Managed by: {classItem.managedBy.firstName}{' '}
                  {classItem.managedBy.lastName}
                </Typography>

                {/* Created Date */}
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: 'block', mt: 2 }}
                >
                  Created: {new Date(classItem.createdAt).toLocaleDateString()}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Results Summary */}
      {totalClasses > 0 && (
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Showing {classes.length} of {totalClasses} classes
          </Typography>
        </Box>
      )}

      {/* Create Class Modal */}
      <CreateClassModal
        open={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={handleCreateSuccess}
      />
    </Box>
  );
};

export default Classes;

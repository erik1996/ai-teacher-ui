import { Add, Assignment, Edit, Visibility } from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  IconButton,
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api/api';
import CreateAssignmentModal from '../../components/CreateAssignmentModal';
import { ROUTES } from '../../constants/routes';

type Assignment = {
  id: number;
  name: string;
  cefr_level: string;
  focus_areas: {
    grammar?: string[];
    vocabulary?: string[];
  };
  question_counts: {
    grammar?: number;
    vocabulary?: number;
  };
  created_at: string;
};

const Assignments: React.FC = () => {
  const navigate = useNavigate();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false,
  });

  const fetchAssignments = async (page: number = 1, limit: number = 10) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.assignment.getAssignments({
        page,
        limit,
      });
      setAssignments(response.data.assignments);
      setPagination(response.data.pagination);
    } catch (error: any) {
      console.error('Failed to fetch assignments:', error);
      setError('Failed to load assignments. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  const handleCreateAssignment = async (assignmentData: any) => {
    try {
      console.log('Creating assignment:', assignmentData);
      // The assignment creation is handled in the CreateAssignmentModal
      // We just need to refresh the assignments list
      await fetchAssignments(pagination.page, pagination.limit);
    } catch (error) {
      console.error('Failed to refresh assignments:', error);
    }
  };

  const handleAssignmentClick = (assignmentId: number) => {
    navigate(
      ROUTES.TEACHER.ASSIGNMENT_DETAILS.replace(':id', assignmentId.toString())
    );
  };

  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
        }}
      >
        <Typography variant="h4" component="h1">
          Assignments
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{ borderRadius: 2 }}
          onClick={() => setIsCreateModalOpen(true)}
        >
          Create Assignment
        </Button>
      </Box>

      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      ) : (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          {assignments.map((assignment) => (
            <Box
              key={assignment.id}
              sx={{ flex: '1 1 300px', minWidth: '300px' }}
            >
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                  },
                }}
                onClick={() => handleAssignmentClick(assignment.id)}
              >
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      mb: 2,
                    }}
                  >
                    <Typography
                      variant="h6"
                      component="h2"
                      sx={{ fontWeight: 600, flexGrow: 1, mr: 1 }}
                    >
                      {assignment.name}
                    </Typography>
                    <Chip
                      label={assignment.cefr_level}
                      color="primary"
                      size="small"
                    />
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1 }}
                    >
                      <strong>CEFR Level:</strong> {assignment.cefr_level}
                    </Typography>

                    {assignment.focus_areas.grammar &&
                      assignment.focus_areas.grammar.length > 0 && (
                        <Box sx={{ mb: 1 }}>
                          <Typography variant="body2" color="text.secondary">
                            <strong>Grammar:</strong>{' '}
                            {assignment.focus_areas.grammar.join(', ')}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Questions: {assignment.question_counts.grammar || 0}
                          </Typography>
                        </Box>
                      )}

                    {assignment.focus_areas.vocabulary &&
                      assignment.focus_areas.vocabulary.length > 0 && (
                        <Box sx={{ mb: 1 }}>
                          <Typography variant="body2" color="text.secondary">
                            <strong>Vocabulary:</strong>{' '}
                            {assignment.focus_areas.vocabulary.join(', ')}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Questions:{' '}
                            {assignment.question_counts.vocabulary || 0}
                          </Typography>
                        </Box>
                      )}

                    <Typography variant="body2" color="text.secondary">
                      <strong>Created:</strong>{' '}
                      {new Date(assignment.created_at).toLocaleDateString()}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mt: 'auto',
                    }}
                  >
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton
                        size="small"
                        color="primary"
                        title="View Details"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAssignmentClick(assignment.id);
                        }}
                      >
                        <Visibility />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="primary"
                        title="Edit Assignment"
                        onClick={(e) => {
                          e.stopPropagation();
                          // TODO: Implement edit functionality
                        }}
                      >
                        <Edit />
                      </IconButton>
                    </Box>
                    <Assignment
                      sx={{ color: 'text.secondary', fontSize: 20 }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      )}

      {!isLoading && !error && assignments.length === 0 && (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <Assignment sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No assignments yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Create your first assignment to get started
            </Typography>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setIsCreateModalOpen(true)}
            >
              Create Assignment
            </Button>
          </CardContent>
        </Card>
      )}

      <CreateAssignmentModal
        open={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateAssignment}
      />
    </Box>
  );
};

export default Assignments;

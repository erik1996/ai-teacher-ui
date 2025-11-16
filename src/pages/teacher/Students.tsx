import { Email, FilterList, Group, Person, Search } from '@mui/icons-material';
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
  InputAdornment,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { api } from '../../api/api';

type Student = {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  status: 'invited' | 'registered' | 'active' | 'suspended' | 'deleted';
  createdAt: string;
  updatedAt: string;
};

const Students: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [totalStudents, setTotalStudents] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Pagination state
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    total_pages: 0,
  });

  // Filtering state
  const [filters, setFilters] = useState({
    status: undefined as
      | 'invited'
      | 'registered'
      | 'active'
      | 'suspended'
      | 'deleted'
      | undefined,
    group_id: undefined as number | undefined,
    is_active: undefined as boolean | undefined,
  });
  const [showFilters, setShowFilters] = useState(false);

  const fetchStudents = async (
    page = pagination.page,
    limit = pagination.limit
  ) => {
    try {
      setIsLoading(true);
      setError(null);

      const params: any = {
        page,
        limit,
      };

      if (searchTerm) {
        params.search = searchTerm;
      }

      if (filters.status) {
        params.status = filters.status;
      }

      if (filters.group_id) {
        params.group_id = filters.group_id;
      }

      if (filters.is_active !== undefined) {
        params.is_active = filters.is_active;
      }

      const response = await api.student.getStudents(params);
      setStudents(response.data.students);
      setTotalStudents(response.data.total);
      setPagination((prev) => ({
        ...prev,
        page: response.data.page,
        limit: response.data.limit,
        total: response.data.total,
        total_pages: response.data.total_pages,
      }));
    } catch (error: any) {
      console.error('Failed to fetch students:', error);
      setError('Failed to load students. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchStudents();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    page: number
  ) => {
    fetchStudents(page);
  };

  const handleFilterChange = (field: string, value: any) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplyFilters = () => {
    fetchStudents(1); // Reset to first page when applying filters
  };

  const handleClearFilters = () => {
    setFilters({
      status: undefined,
      group_id: undefined,
      is_active: undefined,
    });
    fetchStudents(1);
  };

  const filteredStudents = students;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'registered':
        return 'primary';
      case 'invited':
        return 'warning';
      case 'suspended':
        return 'error';
      case 'deleted':
        return 'default';
      default:
        return 'default';
    }
  };

  if (error) {
    return (
      <Box>
        <Alert severity="error">{error}</Alert>
        <Box sx={{ mt: 2 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Students
          </Typography>
        </Box>
      </Box>
    );
  }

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
          Students
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<FilterList />}
            onClick={() => setShowFilters(!showFilters)}
            size="small"
          >
            Filters
          </Button>
          <TextField
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search color="action" />
                </InputAdornment>
              ),
            }}
            sx={{ minWidth: 250 }}
          />
        </Box>
      </Box>

      {/* Filter Controls */}
      {showFilters && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Filter Students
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
                <InputLabel>Status</InputLabel>
                <Select
                  value={filters.status || ''}
                  onChange={(e) =>
                    handleFilterChange('status', e.target.value || undefined)
                  }
                  label="Status"
                >
                  <MenuItem value="">All Statuses</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="registered">Registered</MenuItem>
                  <MenuItem value="invited">Invited</MenuItem>
                  <MenuItem value="suspended">Suspended</MenuItem>
                  <MenuItem value="deleted">Deleted</MenuItem>
                </Select>
              </FormControl>

              <FormControl sx={{ minWidth: 150 }}>
                <InputLabel>Active Status</InputLabel>
                <Select
                  value={
                    filters.is_active === undefined
                      ? ''
                      : filters.is_active.toString()
                  }
                  onChange={(e) =>
                    handleFilterChange(
                      'is_active',
                      e.target.value === ''
                        ? undefined
                        : e.target.value === 'true'
                    )
                  }
                  label="Active Status"
                >
                  <MenuItem value="">All</MenuItem>
                  <MenuItem value="true">Active</MenuItem>
                  <MenuItem value="false">Inactive</MenuItem>
                </Select>
              </FormControl>

              <TextField
                label="Group ID"
                type="number"
                value={filters.group_id || ''}
                onChange={(e) =>
                  handleFilterChange(
                    'group_id',
                    e.target.value ? parseInt(e.target.value) : undefined
                  )
                }
                size="small"
                sx={{ minWidth: 120 }}
              />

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

      {isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {!isLoading && (
        <>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
            {filteredStudents.map((student) => (
              <Box
                key={student.id}
                sx={{ flex: '1 1 300px', minWidth: '300px' }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        mb: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: '50%',
                          backgroundColor: 'primary.main',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mr: 2,
                        }}
                      >
                        <Person sx={{ color: 'white', fontSize: 24 }} />
                      </Box>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography
                          variant="h6"
                          component="h2"
                          sx={{ fontWeight: 600, mb: 0.5 }}
                        >
                          {student.firstName} {student.lastName}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ display: 'flex', alignItems: 'center' }}
                        >
                          <Email sx={{ fontSize: 16, mr: 0.5 }} />
                          {student.email}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ mb: 2 }}>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          mb: 1,
                        }}
                      >
                        <Typography variant="body2" color="text.secondary">
                          Status
                        </Typography>
                        <Chip
                          label={student.status}
                          color={getStatusColor(student.status)}
                          size="small"
                          variant="outlined"
                        />
                      </Box>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <Typography variant="body2" color="text.secondary">
                          Student ID
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          #{student.id}
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mt: 'auto',
                      }}
                    >
                      <Typography variant="caption" color="text.secondary">
                        Created:{' '}
                        {new Date(student.createdAt).toLocaleDateString()}
                      </Typography>
                      <IconButton
                        size="small"
                        color="primary"
                        title="View Profile"
                      >
                        <Person />
                      </IconButton>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Box>

          {/* Pagination */}
          {pagination.total_pages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={pagination.total_pages}
                page={pagination.page}
                onChange={handlePageChange}
                color="primary"
                size="large"
                showFirstButton
                showLastButton
              />
            </Box>
          )}

          {/* Results Summary */}
          {pagination.total > 0 && (
            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Showing {students.length} of {pagination.total} students
                {pagination.total_pages > 1 &&
                  ` (Page ${pagination.page} of ${pagination.total_pages})`}
              </Typography>
            </Box>
          )}

          {filteredStudents.length === 0 && (
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 6 }}>
                <Group sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  {searchTerm ? 'No students found' : 'No students yet'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {searchTerm
                    ? 'Try adjusting your search terms'
                    : 'Students will appear here once they join your classes'}
                </Typography>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </Box>
  );
};

export default Students;

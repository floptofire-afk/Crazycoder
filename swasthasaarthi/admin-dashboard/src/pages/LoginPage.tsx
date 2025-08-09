import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import { AdminPanelSettings, Lock } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

const LoginPage: React.FC = () => {
  const { login, loading } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState<string>('');
  const [showDemo, setShowDemo] = useState(false);

  const handleInputChange = (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value,
    }));
    if (error) setError('');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!formData.username.trim() || !formData.password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    const success = await login(formData.username, formData.password);
    if (!success) {
      setError('Invalid username or password');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #2C3E50 0%, #4A90E2 100%)',
        padding: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={10}
          sx={{
            padding: 4,
            borderRadius: 2,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <AdminPanelSettings sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
            <Typography variant="h4" component="h1" gutterBottom color="primary">
              SwasthaSaarthi
            </Typography>
            <Typography variant="h6" color="textSecondary" gutterBottom>
              Admin Dashboard Login
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Secure access for healthcare administrators
            </Typography>
          </Box>

          {/* Login Form */}
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Username"
              variant="outlined"
              value={formData.username}
              onChange={handleInputChange('username')}
              margin="normal"
              required
              autoComplete="username"
              disabled={loading}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              variant="outlined"
              value={formData.password}
              onChange={handleInputChange('password')}
              margin="normal"
              required
              autoComplete="current-password"
              disabled={loading}
              sx={{ mb: 3 }}
            />

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} /> : <Lock />}
              sx={{
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600,
                mb: 2,
              }}
            >
              {loading ? 'Logging in...' : 'Secure Admin Login'}
            </Button>
          </form>

          {/* Demo Credentials */}
          <Divider sx={{ my: 3 }} />
          
          <Box sx={{ textAlign: 'center' }}>
            <Button
              variant="text"
              size="small"
              onClick={() => setShowDemo(!showDemo)}
              sx={{ mb: 2 }}
            >
              {showDemo ? 'Hide' : 'Show'} Demo Credentials
            </Button>
            
            {showDemo && (
              <Card variant="outlined" sx={{ mt: 2 }}>
                <CardContent sx={{ py: 2 }}>
                  <Typography variant="subtitle2" color="primary" gutterBottom>
                    Demo Admin Accounts:
                  </Typography>
                  <Typography variant="body2" component="div" sx={{ textAlign: 'left' }}>
                    <strong>Username:</strong> admin.phc<br />
                    <strong>Password:</strong> admin123<br />
                    <em>Dr. Suresh Verma (PHC Administrator)</em>
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="body2" component="div" sx={{ textAlign: 'left' }}>
                    <strong>Username:</strong> admin.district<br />
                    <strong>Password:</strong> admin123<br />
                    <em>Dr. Meera Patel (District Administrator)</em>
                  </Typography>
                </CardContent>
              </Card>
            )}
          </Box>

          {/* Footer */}
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Typography variant="body2" color="textSecondary">
              This is a secure portal for authorized healthcare administrators only.
            </Typography>
            <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
              Demo version - In production, this would use secure authentication protocols.
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default LoginPage;
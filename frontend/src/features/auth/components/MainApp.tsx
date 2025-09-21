import React from 'react';
import { useAuth } from '../../../shared/context/AuthContext';
import LoginForm from './LoginForm';
import Dashboard from '../../buses/components/Dashboard';
import { Box, CircularProgress } from '@mui/material';

const MainApp: React.FC = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="50vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return isAuthenticated ? <Dashboard /> : <LoginForm />;
};

export default MainApp;
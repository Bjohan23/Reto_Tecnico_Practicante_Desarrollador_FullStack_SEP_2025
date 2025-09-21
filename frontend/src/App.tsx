import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Container } from '@mui/material';
import { AuthProvider } from './shared/context/AuthContext';
import { theme } from './app/theme/theme';
import MainApp from './features/auth/components/MainApp';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <MainApp />
        </Container>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

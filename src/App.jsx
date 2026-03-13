import { useState } from 'react';
import { ThemeProvider, CssBaseline, Snackbar, Alert } from '@mui/material';
import { theme } from './theme';
import Login from './Login';
import MenuSuperior from './MenuSuperior';
import Funcionarios from './Funcionarios';

export default function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [showToast, setShowToast] = useState(false); 

  
  const handleLoginSuccess = () => {
    setIsLogged(true);
    setShowToast(true); 
  };

  
  const handleCloseToast = (event, reason) => {
    if (reason === 'clickaway') {
      return; 
    }
    setShowToast(false); 
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> 
      
      {!isLogged ? (
        <Login onLoginSuccess={handleLoginSuccess} />
      ) : (
        <>
          <MenuSuperior onLogout={() => setIsLogged(false)} />
          <Funcionarios />
          
          {}
          <Snackbar 
            open={showToast} 
            autoHideDuration={4000} 
            onClose={handleCloseToast}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} 
          >
            <Alert onClose={handleCloseToast} severity="success" variant="filled" sx={{ width: '100%' }}>
              Login efetuado com sucesso! Bem-vindo ao WM.
            </Alert>
          </Snackbar>
        </>
      )}
    </ThemeProvider>
  );
}
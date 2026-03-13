import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#064e3b', 
      light: '#047857', 
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#000000', 
      contrastText: '#ffffff',
    },
    background: {
      default: '#f0fdf4', 
      paper: '#ffffff', 
    },
    text: {
      primary: '#000000',
      secondary: '#064e3b', 
    }
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 800, color: '#000000' },
    h5: { fontWeight: 800, color: '#000000' },
  },
  shape: {
    borderRadius: 8, 
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontWeight: 'bold',
          textTransform: 'none',
          padding: '12px 24px',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'scale(1.02)', 
            boxShadow: '0 8px 16px rgba(6, 78, 59, 0.3)', 
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '&.Mui-focused fieldset': {
              borderColor: '#000000', 
              borderWidth: '2px',
            },
          }
        }
      }
    }
  },
});
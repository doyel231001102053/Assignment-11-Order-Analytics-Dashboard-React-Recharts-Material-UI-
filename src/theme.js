import { createTheme } from '@mui/material/styles';

export const buildTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: '#6366f1' },
      secondary: { main: '#06b6d4' },
      background:
        mode === 'dark'
          ? { default: '#0b1020', paper: '#141a2e' }
          : { default: '#f4f6fb', paper: '#ffffff' },
    },
    shape: { borderRadius: 16 },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },
    },
    components: {
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } } },
    },
  });

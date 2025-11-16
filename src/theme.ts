import { createTheme } from '@mui/material/styles';

// Create MUI theme matching the current design system
export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#daa520',
      light: '#f0d000',
      dark: '#b8860b',
      contrastText: '#1a1611',
    },
    secondary: {
      main: '#cd853f',
      light: '#e8e0d1',
      dark: '#2d2723',
      contrastText: '#f5f1eb',
    },
    background: {
      default: '#1a1611',
      paper: '#2d2723',
    },
    text: {
      primary: '#f5f1eb',
      secondary: '#c8bc8b',
      disabled: 'rgba(200, 188, 139, 0.5)',
    },
    divider: 'rgba(218, 165, 32, 0.2)',
    error: {
      main: '#ef4444',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#f0d000',
      contrastText: '#1a1611',
    },
    info: {
      main: '#daa520',
      contrastText: '#1a1611',
    },
    success: {
      main: '#daa520',
      contrastText: '#1a1611',
    },
    action: {
      hover: 'rgba(218, 165, 32, 0.1)',
      selected: 'rgba(218, 165, 32, 0.2)',
      disabled: 'rgba(200, 188, 139, 0.3)',
      disabledBackground: 'rgba(45, 39, 35, 0.5)',
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  typography: {
    fontFamily:
      'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem',
      lineHeight: 1.2,
      '@media (max-width:600px)': {
        fontSize: '2rem',
      },
    },
    h2: {
      fontWeight: 700,
      fontSize: '2rem',
      lineHeight: 1.3,
      '@media (max-width:600px)': {
        fontSize: '1.75rem',
      },
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.75rem',
      lineHeight: 1.4,
      '@media (max-width:600px)': {
        fontSize: '1.5rem',
      },
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
      '@media (max-width:600px)': {
        fontSize: '1.25rem',
      },
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.5,
      '@media (max-width:600px)': {
        fontSize: '1.125rem',
      },
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.125rem',
      lineHeight: 1.5,
      '@media (max-width:600px)': {
        fontSize: '1rem',
      },
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
      '@media (max-width:600px)': {
        fontSize: '0.875rem',
      },
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      '@media (max-width:600px)': {
        fontSize: '0.75rem',
      },
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
      fontSize: '1rem',
      '@media (max-width:600px)': {
        fontSize: '0.875rem',
      },
    },
    caption: {
      fontSize: '0.75rem',
      '@media (max-width:600px)': {
        fontSize: '0.6875rem',
      },
    },
  },
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#1a1611',
          color: '#f5f1eb',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        },
        '*': {
          transition:
            'background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease',
        },
        // Owl animations
        '@keyframes owl-float': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '25%': { transform: 'translateY(-8px) rotate(1deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
          '75%': { transform: 'translateY(-6px) rotate(-1deg)' },
        },
        '@keyframes owl-breathe': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
        '@keyframes blink-caret': {
          'from, to': { borderColor: 'transparent' },
          '50%': { borderColor: '#daa520' },
        },
        '@keyframes rotate': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        '@keyframes golden-sparkle': {
          '0%, 100%': { opacity: 0, transform: 'scale(0) rotate(0deg)' },
          '50%': { opacity: 1, transform: 'scale(1) rotate(180deg)' },
        },
        '@keyframes feather-float': {
          '0%': {
            transform: 'translateY(100vh) rotate(0deg) translateX(0px)',
            opacity: 0,
          },
          '10%': { opacity: 1 },
          '90%': { opacity: 1 },
          '100%': {
            transform: 'translateY(-100px) rotate(360deg) translateX(50px)',
            opacity: 0,
          },
        },
        // Floating particles
        '.owl-particle': {
          position: 'absolute',
          width: '4px',
          height: '4px',
          background: '#daa520',
          borderRadius: '50%',
          opacity: 0,
          animation: 'feather-float linear infinite',
        },
        '.owl-particle-1': {
          left: '10%',
          animationDuration: '15s',
          animationDelay: '0s',
        },
        '.owl-particle-2': {
          left: '20%',
          animationDuration: '18s',
          animationDelay: '2s',
        },
        '.owl-particle-3': {
          left: '60%',
          animationDuration: '20s',
          animationDelay: '4s',
        },
        '.owl-particle-4': {
          left: '80%',
          animationDuration: '16s',
          animationDelay: '6s',
        },
        '.owl-particle-5': {
          left: '40%',
          animationDuration: '22s',
          animationDelay: '8s',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 24px',
          fontWeight: 600,
          textTransform: 'none',
          fontSize: '1rem',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '@media (max-width:600px)': {
            padding: '6px 16px',
            fontSize: '0.875rem',
          },
        },
        contained: {
          backgroundColor: '#daa520',
          color: '#1a1611',
          boxShadow: '0 2px 8px rgba(218, 165, 32, 0.3)',
          '&:hover': {
            backgroundColor: '#b8860b',
            boxShadow: '0 4px 16px rgba(218, 165, 32, 0.4)',
            transform: 'translateY(-1px)',
          },
          '&:disabled': {
            backgroundColor: 'rgba(218, 165, 32, 0.5)',
            color: 'rgba(26, 22, 17, 0.7)',
          },
        },
        outlined: {
          borderColor: 'rgba(218, 165, 32, 0.3)',
          color: '#f5f1eb',
          '&:hover': {
            borderColor: 'rgba(218, 165, 32, 0.5)',
            backgroundColor: 'rgba(218, 165, 32, 0.1)',
          },
          '&:disabled': {
            borderColor: 'rgba(218, 165, 32, 0.2)',
            color: 'rgba(245, 241, 235, 0.6)',
          },
        },
        text: {
          color: '#daa520',
          '&:hover': {
            backgroundColor: 'rgba(218, 165, 32, 0.1)',
          },
        },
        sizeLarge: {
          padding: '12px 32px',
          fontSize: '1.125rem',
          '@media (max-width:600px)': {
            padding: '10px 24px',
            fontSize: '1rem',
          },
        },
        sizeSmall: {
          padding: '6px 16px',
          fontSize: '0.875rem',
          '@media (max-width:600px)': {
            padding: '4px 12px',
            fontSize: '0.75rem',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: 'rgba(45, 39, 35, 0.5)',
            borderRadius: 8,
            fontSize: '1rem',
            transition: 'all 0.3s ease',
            '@media (max-width:600px)': {
              fontSize: '0.875rem',
            },
            '& fieldset': {
              borderColor: 'rgba(218, 165, 32, 0.3)',
              transition: 'border-color 0.3s ease',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(218, 165, 32, 0.5)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#daa520',
              borderWidth: 2,
            },
            '&.Mui-error fieldset': {
              borderColor: '#ef4444',
            },
          },
          '& .MuiInputLabel-root': {
            color: '#c8bc8b',
            fontSize: '1rem',
            '@media (max-width:600px)': {
              fontSize: '0.875rem',
            },
            '&.Mui-focused': {
              color: '#daa520',
            },
            '&.Mui-error': {
              color: '#ef4444',
            },
          },
          '& .MuiOutlinedInput-input': {
            color: '#f5f1eb',
            padding: '14px 16px',
            '@media (max-width:600px)': {
              padding: '12px 14px',
            },
          },
          '& .MuiFormHelperText-root': {
            fontSize: '0.875rem',
            '@media (max-width:600px)': {
              fontSize: '0.75rem',
            },
            '&.Mui-error': {
              color: '#ef4444',
            },
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(45, 39, 35, 0.5)',
          borderRadius: 8,
          '& .MuiSelect-select': {
            color: '#f5f1eb',
            padding: '14px 16px',
            '@media (max-width:600px)': {
              padding: '12px 14px',
              fontSize: '0.875rem',
            },
          },
          '& fieldset': {
            borderColor: 'rgba(218, 165, 32, 0.3)',
          },
          '&:hover fieldset': {
            borderColor: 'rgba(218, 165, 32, 0.5)',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#daa520',
          },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: '#2d2723',
          border: '1px solid rgba(218, 165, 32, 0.2)',
          borderRadius: 8,
          maxHeight: 300,
          '@media (max-width:600px)': {
            maxHeight: 200,
          },
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          color: '#f5f1eb',
          fontSize: '1rem',
          minHeight: 48,
          padding: '12px 24px',
          '@media (max-width:600px)': {
            fontSize: '0.875rem',
            minHeight: 40,
            padding: '8px 16px',
          },
          '&:hover': {
            backgroundColor: 'rgba(218, 165, 32, 0.1)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(218, 165, 32, 0.2)',
            '&:hover': {
              backgroundColor: 'rgba(218, 165, 32, 0.3)',
            },
          },
        },
      },
    },
    MuiFormControl: {
      styleOverrides: {
        root: {
          '& .MuiInputLabel-root': {
            color: '#c8bc8b',
            fontSize: '1rem',
            '@media (max-width:600px)': {
              fontSize: '0.875rem',
            },
            '&.Mui-focused': {
              color: '#daa520',
            },
          },
        },
      },
    },
    MuiInputAdornment: {
      styleOverrides: {
        root: {
          '& .MuiIconButton-root': {
            color: '#c8bc8b',
            padding: 8,
            '@media (max-width:600px)': {
              padding: 6,
            },
            '&:hover': {
              backgroundColor: 'rgba(218, 165, 32, 0.1)',
              color: '#daa520',
            },
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: '#c8bc8b',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: 'rgba(218, 165, 32, 0.1)',
            color: '#daa520',
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontSize: '1rem',
          '@media (max-width:600px)': {
            fontSize: '0.875rem',
          },
        },
        standardError: {
          backgroundColor: 'rgba(244, 67, 54, 0.1)',
          border: '1px solid rgba(244, 67, 54, 0.2)',
          color: '#f44336',
          '& .MuiAlert-icon': {
            color: '#f44336',
          },
        },
        standardWarning: {
          backgroundColor: 'rgba(240, 208, 0, 0.1)',
          border: '1px solid rgba(240, 208, 0, 0.2)',
          color: '#f0d000',
          '& .MuiAlert-icon': {
            color: '#f0d000',
          },
        },
        standardInfo: {
          backgroundColor: 'rgba(218, 165, 32, 0.1)',
          border: '1px solid rgba(218, 165, 32, 0.2)',
          color: '#daa520',
          '& .MuiAlert-icon': {
            color: '#daa520',
          },
        },
        standardSuccess: {
          backgroundColor: 'rgba(218, 165, 32, 0.1)',
          border: '1px solid rgba(218, 165, 32, 0.2)',
          color: '#daa520',
          '& .MuiAlert-icon': {
            color: '#daa520',
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(218, 165, 32, 0.2)',
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingLeft: 16,
          paddingRight: 16,
          '@media (max-width:600px)': {
            paddingLeft: 8,
            paddingRight: 8,
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          color: 'inherit',
        },
        h1: {
          color: '#f5f1eb',
          fontWeight: 700,
        },
        h2: {
          color: '#f5f1eb',
          fontWeight: 700,
        },
        h3: {
          color: '#f5f1eb',
          fontWeight: 600,
        },
        h4: {
          color: '#f5f1eb',
          fontWeight: 600,
        },
        h5: {
          color: '#f5f1eb',
          fontWeight: 600,
        },
        h6: {
          color: '#f5f1eb',
          fontWeight: 600,
        },
        body1: {
          color: '#f5f1eb',
        },
        body2: {
          color: '#c8bc8b',
        },
        caption: {
          color: '#c8bc8b',
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: '#daa520',
          textDecoration: 'none',
          fontWeight: 500,
          transition: 'all 0.3s ease',
          '&:hover': {
            textDecoration: 'underline',
            color: '#f0d000',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#2d2723',
          border: '1px solid rgba(218, 165, 32, 0.2)',
          borderRadius: 16,
          '@media (max-width:600px)': {
            borderRadius: 12,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#2d2723',
          border: '1px solid rgba(218, 165, 32, 0.2)',
          borderRadius: 16,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '@media (max-width:600px)': {
            borderRadius: 12,
          },
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 32px rgba(218, 165, 32, 0.2)',
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: '#2d2723',
          border: '1px solid rgba(218, 165, 32, 0.2)',
          borderRadius: 16,
          '@media (max-width:600px)': {
            margin: 8,
            width: 'calc(100% - 16px)',
            borderRadius: 12,
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#2d2723',
          borderBottom: '1px solid rgba(218, 165, 32, 0.2)',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          paddingLeft: 24,
          paddingRight: 24,
          '@media (max-width:600px)': {
            paddingLeft: 16,
            paddingRight: 16,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          fontWeight: 500,
          borderRadius: 50,
          transition: 'all 0.3s ease',
          '@media (max-width:600px)': {
            fontSize: '0.75rem',
          },
        },
        colorPrimary: {
          backgroundColor: 'rgba(218, 165, 32, 0.1)',
          border: '1px solid rgba(218, 165, 32, 0.2)',
          color: '#daa520',
          '& .MuiChip-icon': {
            color: '#daa520',
          },
        },
        colorSecondary: {
          backgroundColor: 'rgba(205, 133, 63, 0.1)',
          border: '1px solid rgba(205, 133, 63, 0.3)',
          color: '#cd853f',
        },
        colorDefault: {
          backgroundColor: 'rgba(205, 133, 63, 0.1)',
          border: '1px solid rgba(205, 133, 63, 0.3)',
          color: '#cd853f',
        },
      },
    },
  },
});

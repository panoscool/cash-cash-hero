"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "class",
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#1976d2",
          contrastText: "#ffffff",
        },
        secondary: {
          main: "#4caf50", // income
          contrastText: "#ffffff",
        },
        error: {
          main: "#f44336", // expense
          contrastText: "#ffffff",
        },
        background: {
          default: "#f5f7fa",
          paper: "#ffffff",
        },
        text: {
          primary: "#1a1a1a",
          secondary: "#5f6368",
        },
      },
    },
    dark: {
      palette: {
        primary: {
          main: "#90caf9",
          contrastText: "#0d1117",
        },
        secondary: {
          main: "#81c784",
          contrastText: "#0d1117",
        },
        error: {
          main: "#ef9a9a",
          contrastText: "#0d1117",
        },
        background: {
          default: "#0d1117",
          paper: "#161b22",
        },
        text: {
          primary: "#e4e4e4",
          secondary: "#9e9e9e",
        },
      },
    },
  },
  typography: {
    fontFamily: "var(--font-roboto), sans-serif",
    h1: { fontSize: "2rem", fontWeight: 700 },
    h2: { fontSize: "1.5rem", fontWeight: 600 },
    h3: { fontSize: "1.25rem", fontWeight: 500 },
    body1: { fontSize: "1rem" },
    body2: { fontSize: "0.875rem" },
  },
  components: {
    MuiTextField: {
      defaultProps: {
        size: "small",
        variant: "outlined",
        fullWidth: true,
      },
    },
    MuiSelect: {
      defaultProps: {
        size: "small",
        variant: "outlined",
        fullWidth: true,
      },
      styleOverrides: {
        root: {
          "& .MuiSelect-select": {
            padding: "7px 14px",
          },
        },
      },
    },
    MuiFormControl: {
      defaultProps: {
        fullWidth: true,
      },
    },
    MuiButton: {
      defaultProps: {
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 12,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "capitalize",
        },
      },
    },
    MuiToggleButton: {
      defaultProps: {
        size: "small",
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          textTransform: "capitalize",
        },
      },
    },
    MuiAutocomplete: {
      defaultProps: {
        size: "small",
        fullWidth: true,
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
});

export default theme;

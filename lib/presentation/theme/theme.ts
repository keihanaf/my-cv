import { createTheme } from "@mui/material/styles";

export function createAppTheme(direction: "ltr" | "rtl") {
  return createTheme({
    direction,
    cssVariables: { colorSchemeSelector: "class" },
    colorSchemes: {
      light: {
        palette: {
          background: { default: "#fcfcfa", paper: "#ffffff" },
          text: { primary: "#172820", secondary: "#516158" },
          primary: { main: "#215d48", contrastText: "#ffffff" },
          divider: "#d9e0db",
        },
      },
      dark: {
        palette: {
          background: { default: "#121c18", paper: "#192721" },
          text: { primary: "#f2f6f1", secondary: "#b6c6bd" },
          primary: { main: "#9bd7ba", contrastText: "#10261c" },
          divider: "#35473f",
        },
      },
    },
    typography: {
      fontFamily: "var(--body-font)",
      button: { fontWeight: 700, textTransform: "none", letterSpacing: 0 },
    },
    shape: { borderRadius: 10 },
    components: {
      MuiButton: { defaultProps: { disableElevation: true } },
      MuiButtonBase: { defaultProps: { disableRipple: true } },
    },
  });
}

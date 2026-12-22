import { createTheme } from '@mui/material/styles'

// Values come from design.md.
const deepBlue = '#263b7f'
const periwinkle = '#4f6ed4'
const nearBlack = '#1b1818'
const white = '#ffffff'
const coral = '#e25744'
const bodyFont = 'Lato, sans-serif'
const headingFont = "'Filson Pro', Nunito, Lato, sans-serif"

export const colors = {
  blush: '#f4b6ab',
  border: '#e6e6e6',
  tintLearn: '#e8ecf8',
  tintManage: '#fceae7',
  tintConnect: '#e4f4f1',
}

const focusRing = { outline: `3px solid ${periwinkle}`, outlineOffset: 2 }

export const theme = createTheme({
  breakpoints: { values: { xs: 0, sm: 600, md: 768, lg: 1024, xl: 1280 } },
  palette: {
    primary: { main: deepBlue, contrastText: white },
    error: { main: nearBlack },
    text: { primary: nearBlack, secondary: nearBlack },
    background: { default: white, paper: white },
  },
  typography: {
    fontFamily: bodyFont,
    body1: { fontSize: '1rem', lineHeight: 1.5, letterSpacing: 0 },
    h1: { fontFamily: headingFont, fontWeight: 700, fontSize: '2.111rem', lineHeight: 1.2, color: deepBlue },
    h2: { fontFamily: headingFont, fontWeight: 700, fontSize: '1.333rem', lineHeight: 1.5, color: deepBlue },
    button: { fontFamily: headingFont, fontWeight: 700, fontSize: '1rem', textTransform: 'none', letterSpacing: 0 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { fontSize: '112.5%' },
        body: { overflowWrap: 'break-word' },
      },
    },
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
      styleOverrides: { root: { '&.Mui-focusVisible': focusRing } },
    },
    MuiButton: {
      defaultProps: { variant: 'contained', disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 56,
          borderRadius: 8,
          border: `2px solid ${deepBlue}`,
          '&:hover': { backgroundColor: white, color: deepBlue },
          '&[aria-disabled="true"]': { cursor: 'progress' },
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          textDecorationColor: 'currentColor',
          '&:hover': { color: nearBlack },
          '&:focus-visible, &.Mui-focusVisible': focusRing,
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontSize: '1rem',
          fontWeight: 700,
          lineHeight: 1.5,
          color: nearBlack,
          '&.Mui-focused, &.Mui-error': { color: nearBlack },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          height: 56,
          borderRadius: 8,
          fontSize: '1rem',
          '&.Mui-focused': focusRing,
          '& .MuiOutlinedInput-notchedOutline, &:hover .MuiOutlinedInput-notchedOutline, &.Mui-focused .MuiOutlinedInput-notchedOutline':
            { borderColor: deepBlue, borderWidth: 1.5 },
          '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderColor: deepBlue, borderWidth: 3 },
        },
        input: { boxSizing: 'border-box', height: '100%', padding: '0 14px' },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          margin: 0,
          fontSize: '0.889rem',
          lineHeight: 1.5,
          color: nearBlack,
          '&.Mui-error': {
            color: nearBlack,
            fontSize: '1rem',
            fontWeight: 700,
            // Coral is for the icon only; it fails contrast as text.
            '&::before': { content: "'▲' / ''", marginRight: 8, color: coral },
          },
        },
      },
    },
  },
})

import { useEffect, type ReactNode } from 'react'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router-dom'
import { colors } from '../theme'

interface AuthLayoutProps {
  pageTitle: string
  heading: string
  intro: string
  children: ReactNode
}

const frame = {
  width: { xs: 'calc(100% - 32px)', md: 'calc(100% - 48px)', lg: '90%' },
  maxWidth: 1280,
  mx: 'auto',
}

const highlights = [
  { verb: 'Learn', rest: 'about people', tint: colors.tintLearn },
  { verb: 'Manage', rest: 'your team', tint: colors.tintManage },
  { verb: 'Connect', rest: 'with other professionals', tint: colors.tintConnect },
]

export default function AuthLayout({ pageTitle, heading, intro, children }: AuthLayoutProps) {
  useEffect(() => {
    document.title = `${pageTitle} | The Hub`
  }, [pageTitle])

  return (
    <>
      <Box component="header" sx={{ bgcolor: 'primary.main', py: 2 }}>
        <Box sx={frame}>
          <Link
            component={RouterLink}
            to="/"
            underline="none"
            variant="h2"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              minWidth: 48,
              minHeight: 48,
              color: 'primary.contrastText',
              '&:hover': { color: 'primary.contrastText' },
              '&:focus-visible, &.Mui-focusVisible': { outlineColor: 'primary.contrastText' },
            }}
          >
            Hub
          </Link>
        </Box>
      </Box>
      <Box
        component="main"
        sx={{ ...frame, display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '32px 96px', py: 6 }}
      >
        <Box component="section" sx={{ flex: '1 1 320px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="h1">{heading}</Typography>
          <Typography sx={{ maxWidth: 440 }}>{intro}</Typography>
          <Box
            component="ul"
            sx={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: 440, m: 0, mt: 1, p: 0, listStyle: 'none' }}
          >
            {highlights.map(({ verb, rest, tint }) => (
              <Box component="li" key={verb} sx={{ bgcolor: tint, borderRadius: '10px', p: '14px 16px' }}>
                <strong>{verb}</strong> {rest}
              </Box>
            ))}
          </Box>
        </Box>
        {children}
      </Box>
    </>
  )
}

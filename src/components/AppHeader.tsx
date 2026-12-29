import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import { Link as RouterLink } from 'react-router-dom'
import type { User } from '../api/auth'
import ProfileMenu from './ProfileMenu'

export const frame = {
  width: { xs: 'calc(100% - 32px)', md: 'calc(100% - 48px)', lg: '90%' },
  maxWidth: 1280,
  mx: 'auto',
}

export default function AppHeader({ user }: { user?: User }) {
  return (
    <Box component="header" sx={{ bgcolor: 'primary.main', py: 2 }}>
      <Box sx={{ ...frame, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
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
          Test todo list
        </Link>
        {user && <ProfileMenu user={user} />}
      </Box>
    </Box>
  )
}

import { useId, useState } from 'react'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Popover from '@mui/material/Popover'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router-dom'
import { logout, type User } from '../api/auth'
import { colors } from '../theme'

export default function ProfileMenu({ user }: { user: User }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const id = useId()
  const open = Boolean(anchor)

  return (
    <>
      <IconButton
        aria-label={`Open profile for ${user.name}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={(event) => setAnchor(event.currentTarget)}
        sx={{ p: 0, '&.Mui-focusVisible': { outlineColor: 'primary.contrastText' } }}
      >
        <Avatar
          src={user.imageUrl}
          sx={{ width: 48, height: 48, fontSize: '1rem', fontWeight: 700, bgcolor: colors.tintConnect, color: 'primary.main' }}
        >
          {user.name.trim().slice(0, 2).toUpperCase()}
        </Avatar>
      </IconButton>
      <Popover
        open={open}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        transitionDuration={0}
        slotProps={{
          paper: {
            id,
            role: 'dialog',
            'aria-label': 'Profile',
            elevation: 0,
            sx: { width: 320, mt: 1, border: `1px solid ${colors.border}`, borderBottom: `3px solid ${colors.blush}`, borderRadius: '10px' },
          },
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2, overflowWrap: 'anywhere' }}>
          <Box>
            <Typography sx={{ fontWeight: 700 }}>{user.name}</Typography>
            <Typography>{user.email}</Typography>
          </Box>
          <Button component={RouterLink} to="/login" onClick={logout}>
            Log out
          </Button>
        </Box>
      </Popover>
    </>
  )
}

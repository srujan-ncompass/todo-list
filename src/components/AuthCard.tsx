import type { FormEvent, ReactNode } from 'react'
import FormHelperText from '@mui/material/FormHelperText'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router-dom'
import { colors } from '../theme'

interface AuthCardProps {
  title: string
  submitLabel: string
  pendingLabel: string
  pending: boolean
  formError: string
  success: string
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  prompt: string
  linkTo: string
  linkLabel: string
  children?: ReactNode
  /** Replaces the submit button, for when there is nothing left to submit. */
  action?: ReactNode
}

export default function AuthCard(props: AuthCardProps) {
  return (
    <Box
      component="form"
      onSubmit={props.onSubmit}
      noValidate
      sx={{
        flex: '0 1 512px',
        minWidth: 'min(100%, 320px)',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        p: 3,
        border: `1px solid ${colors.border}`,
        borderBottom: `3px solid ${colors.blush}`,
        borderRadius: '10px',
      }}
    >
      <Typography variant="h2">{props.title}</Typography>
      {props.children}
      {props.formError && (
        <FormHelperText error role="alert">
          {props.formError}
        </FormHelperText>
      )}
      {/* Stays in the accessibility tree so later text is announced. */}
      <Typography role="status" sx={{ '&:empty': { position: 'absolute' } }}>
        {props.success}
      </Typography>
      {props.action === undefined ? (
        <Button type="submit" aria-disabled={props.pending}>
          {props.pending ? props.pendingLabel : props.submitLabel}
        </Button>
      ) : (
        props.action
      )}
      <Typography>
        {props.prompt}{' '}
        <Link component={RouterLink} to={props.linkTo} sx={{ display: 'inline-block', py: '10px', fontWeight: 700 }}>
          {props.linkLabel}
        </Link>
      </Typography>
    </Box>
  )
}

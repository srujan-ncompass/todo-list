import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import FormHelperText from '@mui/material/FormHelperText'
import Typography from '@mui/material/Typography'
import { createTask } from '../api/tasks'
import { useAuthForm } from '../hooks/useAuthForm'
import { colors } from '../theme'
import TextField from './TextField'

export default function TaskForm({ onCreated }: { onCreated: () => void }) {
  const { field, handleSubmit, reset, formError, success, pending } = useAuthForm(
    { name: '', deadline: '' },
    ({ name, deadline }) => ({
      name: name.trim() ? undefined : 'Enter a task name.',
      deadline: deadline ? undefined : 'Choose a date and time.',
    }),
    async ({ name, deadline }) => {
      await createTask({ name: name.trim(), deadline: new Date(deadline).toISOString() })
      reset()
      onCreated()
      return 'Task added.'
    },
  )

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        p: 2,
        border: `1px solid ${colors.border}`,
        borderBottom: `3px solid ${colors.blush}`,
        borderRadius: '10px',
      }}
    >
      <Typography variant="h2">Add a task</Typography>
      <TextField label="Task name" type="text" autoComplete="off" {...field('name')} />
      <TextField label="Deadline" type="datetime-local" autoComplete="off" {...field('deadline')} />
      {formError && (
        <FormHelperText error role="alert">
          {formError}
        </FormHelperText>
      )}
      <Typography role="status" sx={{ '&:empty': { position: 'absolute' } }}>
        {success}
      </Typography>
      <Button type="submit" aria-disabled={pending}>
        {pending ? 'Adding task…' : 'Add task'}
      </Button>
    </Box>
  )
}

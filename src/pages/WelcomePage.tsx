import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { AuthError, getUser } from '../api/auth'
import { listTasks, type Task } from '../api/tasks'
import AppHeader, { frame } from '../components/AppHeader'
import TaskForm from '../components/TaskForm'
import { colors } from '../theme'

const STATUS_LABELS = { TODO: 'To do', IN_PROGRESS: 'In progress', DONE: 'Done' }

const formatDeadline = (value: string) =>
  new Date(value).toLocaleString('en-GB', { dateStyle: 'long', timeStyle: 'short' })

export default function WelcomePage() {
  const [tasks, setTasks] = useState<Task[] | null>(null)
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)
  const reload = () => setVersion((current) => current + 1)

  useEffect(() => {
    document.title = 'Welcome | Test todo list'
  }, [])

  useEffect(() => {
    let stale = false
    setError('')
    listTasks().then(
      (result) => !stale && setTasks(result),
      (failure) =>
        !stale && setError(failure instanceof AuthError ? failure.message : 'We could not load your tasks.'),
    )
    return () => {
      stale = true
    }
  }, [version])

  return (
    <>
      <AppHeader user={getUser()} />
      <Box component="main" sx={{ ...frame, py: 6 }}>
        <Box sx={{ maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="h1">Welcome to Test todo list</Typography>
          <TaskForm onCreated={reload} />
          <Typography variant="h2" id="todo-heading">
            Todo task list
          </Typography>
          {error ? (
            <>
              <Typography role="alert">{error}</Typography>
              <Button onClick={reload}>Try again</Button>
            </>
          ) : !tasks ? (
            <Typography role="status">Loading your tasks…</Typography>
          ) : tasks.length === 0 ? (
            <Typography>You have no tasks yet.</Typography>
          ) : (
            <Box
              component="ul"
              aria-labelledby="todo-heading"
              sx={{ display: 'flex', flexDirection: 'column', gap: 2, m: 0, p: 0, listStyle: 'none' }}
            >
              {tasks.map((task) => (
                <Box
                  component="li"
                  key={task.id}
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1,
                    p: 2,
                    border: `1px solid ${colors.border}`,
                    borderBottom: `3px solid ${colors.blush}`,
                    borderRadius: '10px',
                  }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 700 }}>{task.name}</Typography>
                    <Typography>Due {formatDeadline(task.deadline)}</Typography>
                  </Box>
                  <Typography
                    component="span"
                    sx={{ bgcolor: colors.tintConnect, borderRadius: '8px', px: 1.5, fontSize: '0.889rem' }}
                  >
                    {STATUS_LABELS[task.status]}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}
        </Box>
      </Box>
    </>
  )
}

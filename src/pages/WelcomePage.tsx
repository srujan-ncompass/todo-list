import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import Typography from '@mui/material/Typography'
import AppHeader, { frame } from '../components/AppHeader'
import { TODOS } from '../data/todos'
import { CURRENT_USER } from '../data/user'
import { colors } from '../theme'

export default function WelcomePage() {
  const [todos, setTodos] = useState(TODOS)

  useEffect(() => {
    document.title = 'Welcome | The Hub'
  }, [])

  const toggle = (id: string) =>
    setTodos((current) => current.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)))

  return (
    <>
      <AppHeader user={CURRENT_USER} />
      <Box component="main" sx={{ ...frame, py: 6 }}>
        <Box sx={{ maxWidth: 720, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="h1">Welcome to The Hub</Typography>
          <Typography variant="h2" id="todo-heading">
            Todo task list
          </Typography>
          <Box
            component="ul"
            aria-labelledby="todo-heading"
            sx={{ display: 'flex', flexDirection: 'column', gap: 2, m: 0, p: 0, listStyle: 'none' }}
          >
            {todos.map((todo) => (
              <Box
                component="li"
                key={todo.id}
                sx={{
                  border: `1px solid ${colors.border}`,
                  borderBottom: `3px solid ${colors.blush}`,
                  borderRadius: '10px',
                }}
              >
                <FormControlLabel
                  control={<Checkbox checked={todo.done} onChange={() => toggle(todo.id)} sx={{ p: '12px' }} />}
                  label={
                    <>
                      <Box
                        component="span"
                        sx={{ display: 'block', fontWeight: 700, textDecoration: todo.done ? 'line-through' : 'none' }}
                      >
                        {todo.title}
                      </Box>
                      Due {todo.due}
                    </>
                  }
                  sx={{ display: 'flex', m: 0, p: '12px', gap: 1, '& .MuiFormControlLabel-label': { minWidth: 0 } }}
                />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  )
}

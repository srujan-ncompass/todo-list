import { useNavigate } from 'react-router-dom'
import { login } from '../api/auth'
import AuthCard from '../components/AuthCard'
import AuthLayout from '../components/AuthLayout'
import TextField from '../components/TextField'
import { isEmail, useAuthForm } from '../hooks/useAuthForm'

export default function LoginPage() {
  const navigate = useNavigate()
  const { field, handleSubmit, formError, success, pending } = useAuthForm(
    { email: '', password: '' },
    ({ email, password }) => ({
      email: isEmail(email) ? undefined : 'Enter your email address, like name@example.com.',
      password: password ? undefined : 'Enter your password.',
    }),
    async ({ email, password }) => {
      await login({ email: email.trim(), password })
      navigate('/welcome')
      return ''
    },
  )

  return (
    <AuthLayout
      pageTitle="Sign in"
      heading="Welcome back to Test todo list"
      intro="Sign in to pick up where you left off."
    >
      <AuthCard
        title="Sign in"
        submitLabel="Sign in"
        pendingLabel="Signing in…"
        pending={pending}
        formError={formError}
        success={success}
        onSubmit={handleSubmit}
        prompt="New to Test todo list?"
        linkTo="/signup"
        linkLabel="Create an account"
      >
        <TextField label="Email" type="email" autoComplete="email" {...field('email')} />
        <TextField label="Password" type="password" autoComplete="current-password" {...field('password')} />
      </AuthCard>
    </AuthLayout>
  )
}
